const key = "portfolio.visitor-chat.v1";
const pollDelay = 2500;

export function createChat(request, storage) {
  let session;
  try {
    const value = JSON.parse(storage().getItem(key));
    if (value?.conversation_id && value.token) session = value;
  } catch { /* Storage may be disabled. */ }

  let state = { messages: [], sending: false, expired: false, feedback: "", pollError: "", blockedUntil: 0 };
  const listeners = new Set();
  function update(changes) {
    state = { ...state, ...changes };
    listeners.forEach(listener => listener());
  }
  let active = false, cursor = 0, failures = 0, nextPoll = 0;
  let timer, poll, post, pending;
  function clearStoredSession() {
    try { storage().removeItem(key); } catch { /* Optional storage. */ }
  }
  function startFreshConversation() {
    poll?.abort();
    session = null;
    cursor = failures = nextPoll = 0;
    clearStoredSession();
    update({ messages: [], sending: false, expired: false, feedback: "", pollError: "", blockedUntil: 0 });
  }
  function normalizeMessage(item) {
    const id = Number(item?.id ?? item?.message_id);
    if (!Number.isFinite(id)) return null;
    return { ...item, id, text: String(item?.text ?? item?.message ?? "") };
  }
  function schedule(delay = 0) {
    clearTimeout(timer);
    if (active && session && !state.expired) {
      timer = setTimeout(refresh, Math.max(delay, nextPoll - Date.now(), state.blockedUntil - Date.now()));
    }
  }
  function failed(error, sending) {
    if (session && (error.status === 401 || error.status === 404)) {
      session = null;
      cursor = failures = nextPoll = 0;
      clearStoredSession();
      update({ expired: true, feedback: "This conversation has expired. Send a message to start a new one.", pollError: "" });
    } else if (error.status === 429) {
      update({ blockedUntil: Date.now() + Math.max(1000, error.wait || 4000),
        [sending ? "feedback" : "pollError"]: "Too many requests. Please wait before trying again." });
    } else if (sending) {
      update({ feedback: error.status === 422 ? error.feedback || "Please check your message." :
        "Delivery could not be confirmed. Check the chat before sending again." });
    } else {
      update({ pollError: "Can’t load replies right now. Reconnecting…" });
    }
  }
  async function refresh() {
    if (!active || !session || state.expired) return;
    if (poll) { pending = true; return; }
    if (Math.max(nextPoll, state.blockedUntil) > Date.now()) { schedule(); return; }
    clearTimeout(timer);
    const controller = new AbortController();
    poll = controller;
    let delay = pollDelay;
    try {
      const page = await request({ session, cursor, signal: controller.signal });
      if (controller.signal.aborted || state.expired) return;
      const rows = Array.isArray(page.data) ? page.data : Array.isArray(page.messages) ? page.messages : [];
      const incoming = rows.map(normalizeMessage).filter(Boolean);
      const previousCursor = cursor;
      if (incoming.length) {
        const items = new Map(state.messages.map(item => [Number(item.id), item]));
        incoming.forEach(item => items.set(Number(item.id), item));
        update({ messages: [...items.values()].sort((a, b) => Number(a.id) - Number(b.id)) });
      }
      const nextCursor = Number(page.next_cursor ?? page.meta?.next_cursor ?? page.pagination?.next_cursor);
      if (Number.isFinite(nextCursor)) cursor = nextCursor;
      if (incoming.length === 100 && nextCursor > previousCursor) delay = 0;
      failures = 0;
      nextPoll = 0;
      if (state.pollError) update({ pollError: "" });
    } catch (error) {
      if (!controller.signal.aborted && !state.expired) {
        failed(error, false);
        const retryDelay = error.status === 429 && Number.isFinite(error.wait)
          ? Math.max(1000, error.wait)
          : Math.min(60000, pollDelay * 2 ** Math.min(++failures, 4));
        nextPoll = Date.now() + retryDelay;
      }
    } finally {
      poll = null;
      schedule(pending ? 0 : delay);
      pending = false;
    }
  }
  return {
    snapshot: () => state,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    activate(value) {
      active = value;
      if (active) refresh();
      else { clearTimeout(timer); poll?.abort(); }
    },
    dispose() { this.activate(false); post?.abort(); },
    reset() {
      if (!state.expired || post) return;
      startFreshConversation();
    },
    async send(draft) {
      const text = draft.trim();
      if (!text || text.length > 2000 || post) return false;
      if (state.expired) startFreshConversation();
      if (Date.now() < state.blockedUntil) {
        update({ feedback: "Please wait before sending again." });
        return false;
      }
      const controller = new AbortController();
      post = controller;
      update({ sending: true, feedback: "" });
      try {
        const receipt = await request({ session, text, signal: controller.signal });
        if (controller.signal.aborted) return false;
        if (!session) {
          const { conversation_id, token } = receipt.data;
          session = { conversation_id, token };
          try { storage().setItem(key, JSON.stringify(session)); } catch { /* Continue in memory. */ }
        }
        refresh();
        return true;
      } catch (error) {
        if (!controller.signal.aborted) failed(error, true);
        return false;
      } finally {
        post = null;
        update({ sending: false });
      }
    }
  };
}

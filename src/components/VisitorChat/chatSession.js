const key = "portfolio.visitor-chat.v1";

export function createChat(request, storage) {
  let session;
  try {
    const value = JSON.parse(storage().getItem(key));
    if (value?.conversation_id && value.token) session = value;
  } catch { /* Storage may be disabled. */ }

  let state = { messages: [], sending: false, pendingText: "", expired: false, feedback: "", pollError: "", blockedUntil: 0 };
  const listeners = new Set();
  function update(changes) {
    state = { ...state, ...changes };
    listeners.forEach(listener => listener());
  }
  let active = false, cursor = 0, failures = 0, nextPoll = 0;
  let timer, poll, post, pending;
  function wait(ms, signal) {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(resolve, ms);
      signal.addEventListener("abort", () => {
        clearTimeout(timeout);
        reject(new DOMException("The message was cancelled.", "AbortError"));
      }, { once: true });
    });
  }
  function schedule(delay = 0) {
    clearTimeout(timer);
    if (active && session && !state.expired) {
      timer = setTimeout(refresh, Math.max(delay, nextPoll - Date.now(), state.blockedUntil - Date.now()));
    }
  }
  function failed(error, sending) {
    if (session && error.status === 404) {
      update({ expired: true, feedback: "This conversation is no longer available.", pollError: "" });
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
    let delay = 4000;
    try {
      const page = await request({ session, cursor, signal: controller.signal });
      if (controller.signal.aborted || state.expired) return;
      if (page.data.length) {
        const items = new Map(state.messages.map(item => [item.id, item]));
        page.data.forEach(item => items.set(item.id, item));
        update({ messages: [...items.values()].sort((a, b) => a.id - b.id) });
      }
      if (page.data.length === 100 && page.next_cursor > cursor) delay = 0;
      cursor = page.next_cursor;
      failures = 0;
      if (state.pollError) update({ pollError: "" });
    } catch (error) {
      if (!controller.signal.aborted && !state.expired) {
        failed(error, false);
        nextPoll = Date.now() + Math.min(60000, 4000 * 2 ** Math.min(++failures, 4));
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
      poll?.abort();
      session = null;
      try { storage().removeItem(key); } catch { /* Optional storage. */ }
      cursor = failures = nextPoll = 0;
      update({ messages: [], sending: false, pendingText: "", expired: false, feedback: "", pollError: "", blockedUntil: 0 });
    },
    async send(draft) {
      const text = draft.trim();
      if (!text || text.length > 2000 || post || state.expired) return false;
      if (Date.now() < state.blockedUntil) {
        update({ feedback: "Please wait before sending again." });
        return false;
      }
      const controller = new AbortController();
      post = controller;
      update({ sending: true, pendingText: text, feedback: "" });
      try {
        // Give the conversation a natural rhythm and let the UI show the assistant typing.
        await wait(2200 + Math.floor(Math.random() * 801), controller.signal);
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
        update({ sending: false, pendingText: "" });
      }
    }
  };
}

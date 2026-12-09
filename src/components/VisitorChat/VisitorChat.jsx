import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { createChat } from "./chatSession";
import { chatRequest } from "./chatRequest";

const labels = { visitor: "You", assistant: "Portfolio assistant", owner: "Owner" };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function MessageText({ text }) {
  return text.split(/(https?:\/\/[^\s<>"']+)/gi).map((part, index) => {
    if (index % 2 === 0) return part;
    const url = part.replace(/[.,;!?)]+$/, "");
    if (!URL.canParse(url)) return part;
    return <span key={index}><a href={url} target="_blank" rel="noopener noreferrer" className="underline">{url}</a>{part.slice(url.length)}</span>;
  });
}

export default function VisitorChat() {
  const [chat] = useState(() => createChat(chatRequest, () => window.sessionStorage));
  const { messages, sending, pendingText, expired, feedback, pollError } = useSyncExternalStore(chat.subscribe, chat.snapshot);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const launcher = useRef(null), closeButton = useRef(null), list = useRef(null);
  const follow = useRef(true);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const visibility = () => chat.activate(!document.hidden);
    const escape = event => { if (event.key === "Escape") close(); };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("keydown", escape);
    return () => {
      chat.activate(false);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("keydown", escape);
    };
  }, [open, chat]);
  useEffect(() => () => chat.dispose(), [chat]);
  useLayoutEffect(() => {
    if (open && follow.current && list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages, open]);

  async function submit(event) {
    event.preventDefault();
    if (await chat.send(draft)) setDraft("");
  }
  return <aside aria-label="Visitor chat" className="fixed right-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-5">
    <button ref={launcher} type="button" onClick={() => open ? close() : setOpen(true)}
      aria-expanded={open} aria-controls="visitor-chat" aria-label={open ? "Close portfolio chat" : "Open portfolio chat"}
      className={`order-last flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-medium text-primary-foreground shadow-lg ${focus}`}>
      <MessageCircle size={20} aria-hidden="true" /> Chat
    </button>
    <section hidden={!open} id="visitor-chat" role="dialog" aria-labelledby="visitor-chat-title"
      className="w-[min(25rem,calc(100vw-1.5rem))] overflow-hidden rounded-[1.35rem] border border-border/80 bg-card text-card-foreground shadow-2xl shadow-slate-950/25">
      <div className="flex h-[min(37rem,calc(100dvh-5.5rem))] flex-col">
        <header className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/15 via-card to-card px-5 py-4">
          <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25"><Bot size={22} /></div>
              <div>
                <h2 id="visitor-chat-title" className="font-poppins font-semibold">Portfolio assistant</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Usually replies in a few seconds</p>
              </div>
            </div>
            <button type="button" ref={closeButton} onClick={close} aria-label="Close chat" className={`rounded-xl p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground ${focus}`}><X size={19} /></button>
          </div>
        </header>
        <div ref={list} tabIndex={0} role="log" aria-label="Chat messages" aria-relevant="additions"
          onScroll={({ currentTarget: el }) => { follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40; }}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-background/35 p-4 focus-visible:outline-ring">
          {!messages.length && !pendingText && <div className="flex h-full min-h-52 flex-col items-center justify-center px-5 text-center">
            <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary"><Sparkles size={25} /></div>
            <h3 className="font-poppins font-semibold">Let’s talk about your next idea</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Ask about my projects, blog posts, skills, or experience. I’ll get back to you shortly.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2"><span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">Tell me about your projects</span><span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">What do you work with?</span></div>
          </div>}
          {messages.map(message => <div key={message.id} className={`flex items-end gap-2 ${message.sender === "visitor" ? "justify-end" : "justify-start"}`}>
            {message.sender !== "visitor" && <div className="mb-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Bot size={15} /></div>}
            <div className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-sm ${message.sender === "visitor" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border border-border/70 bg-card"}`}>
              <p className={`mb-1 text-[11px] font-semibold uppercase tracking-wide ${message.sender === "visitor" ? "text-primary-foreground/75" : "text-primary"}`}>{labels[message.sender]}</p>
              <p className="whitespace-pre-wrap break-words text-sm leading-6"><MessageText text={message.text} /></p>
            </div>
          </div>)}
          {pendingText && <div className="flex items-end gap-2 justify-end"><div className="max-w-[82%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground opacity-90 shadow-sm"><p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground/75">You</p><p className="whitespace-pre-wrap break-words text-sm leading-6">{pendingText}</p></div></div>}
          {sending && <div className="flex items-end gap-2" role="status" aria-label="Portfolio assistant is typing"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Bot size={15} /></div><div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-border/70 bg-card px-4 py-4"><span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-.3s]" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-.15s]" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary" /></div></div>}
        </div>
        <form onSubmit={submit} className="border-t border-border bg-card p-3">
          <div role="status" className="mb-2 min-h-4 text-xs text-muted-foreground">{[feedback, pollError].filter(Boolean).join(" ")}</div>
          {expired ? <button type="button" disabled={sending} className={`rounded px-2 py-2 underline ${focus}`} onClick={() => chat.reset()}>Start a new chat</button> :
            <div className="flex items-end gap-2">
              <textarea aria-label="Your message" placeholder="Write a message…" rows={2} maxLength={2000} value={draft}
                readOnly={sending} onChange={e => setDraft(e.target.value)}
                className={`min-w-0 flex-1 resize-none rounded-2xl border border-input bg-background px-4 py-3 text-base shadow-inner transition placeholder:text-muted-foreground/70 focus:border-primary ${focus}`} />
              <button type="submit" disabled={sending || !draft.trim()} aria-label={sending ? "Sending message" : "Send message"}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:translate-y-0 disabled:opacity-40 ${focus}`}><Send size={18} /></button>
            </div>}
        </form>
      </div>
    </section>
  </aside>;
}

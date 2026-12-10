import { Bot, Send, UserRound, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { chatRequest } from "./chatRequest";
import { createChat } from "./chatSession";

const labels = { visitor: "You", assistant: "Portfolio assistant", owner: "Owner" };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const chatUnderDevelopment = true;

function RobotMascot({ compact = false }) {
  return <div aria-hidden="true" className={`ebot-icon ${compact ? "ebot-icon-compact" : ""}`}>
    <Bot size={compact ? 28 : 54} strokeWidth={1.8} />
    <span className="ebot-status" />
  </div>;
}

const quickAnswers = [
  ["About me", "I’m Eshrak G, a full-stack web developer in Bangladesh. I use Laravel, PHP, and React to build web applications for businesses.", "/about", "Read my bio"],
  ["Projects", "My work includes e-commerce platforms, booking tools, and systems for managing Hajj and Umrah travel.", "/projects", "Explore my projects"],
  ["Blogs", "You can browse my published blog posts and open any article to read it in full.", "/blogs", "Browse the blog"],
  ["Testimonials", "Want another perspective on my work? My testimonials page collects feedback from people I’ve worked with.", "/testimonial", "Read testimonials"],
  ["Certificates", "My certifications are listed separately from my courses. Open a certificate to see its details.", "/certifications", "View certificates"],
  ["Courses", "My courses page lists the training featured in my portfolio. Select a course to learn more about it.", "/courses", "View courses"],
];

function MessageText({ text }) {
  return text;
}

function ReplyText({ message, secondaryPhone }) {
  const noMatch = /^i couldn['’]t find a matching published portfolio entry\.?$/i;
  if (message.sender !== "assistant" || !noMatch.test(message.text.trim())) {
    return <MessageText text={message.text} />;
  }

  return "Please wait for the owner to come online and reply here.";
}

export default function VisitorChat({ secondaryPhone }) {
  const [chat] = useState(() => createChat(chatRequest, () => window.sessionStorage));
  const { messages, sending, expired, feedback, pollError } = useSyncExternalStore(chat.subscribe, chat.snapshot);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const launcher = useRef(null), closeButton = useRef(null), list = useRef(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const follow = useRef(true);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const visibility = () => chat.activate(!chatUnderDevelopment && !document.hidden);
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
  return <aside aria-label="E-Bot chat" className="fixed right-4 bottom-[calc(8.25rem+env(safe-area-inset-bottom))] z-50 flex flex-row-reverse items-end gap-3 sm:right-5 md:bottom-[calc(4.25rem+env(safe-area-inset-bottom))] lg:bottom-[calc(11.5rem+env(safe-area-inset-bottom))]">
    <button ref={launcher} type="button" onClick={() => open ? close() : setOpen(true)}
      aria-expanded={open} aria-controls="visitor-chat" aria-label={open ? "Close E-Bot chat" : "Open E-Bot chat"}
      className={`group order-first flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 ${open ? "hidden md:flex" : ""} ${focus}`}>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 shadow-xl shadow-primary/20 ring-1 ring-primary/30"><RobotMascot compact /></span>
    </button>
    <section hidden={!open} id="visitor-chat" role="dialog" aria-labelledby="visitor-chat-title"
      className="fixed inset-0 w-full overflow-hidden rounded-none border border-border bg-card text-card-foreground shadow-2xl shadow-slate-950/25 md:static md:w-[min(24rem,calc(100vw-7rem))] md:translate-y-[10.25rem] md:rounded-[1.35rem]">
      <div className="flex h-[100dvh] flex-col md:h-[min(32rem,calc(100dvh-3rem))]">
        <header className="relative overflow-hidden border-b border-border bg-card px-5 py-4">
          <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-muted shadow-lg shadow-primary/20 ring-1 ring-primary/30"><RobotMascot compact /></div>
              <div>
                <h2 id="visitor-chat-title" className="font-poppins font-semibold">E-Bot</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Eshrak’s AI assistant</p>
              </div>
            </div>
            <button type="button" ref={closeButton} onClick={close} aria-label="Close chat" className={`rounded-xl p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground ${focus}`}><X size={19} /></button>
          </div>
        </header>
        {!chatUnderDevelopment && <details className="shrink-0 border-b border-border px-4 py-2" key={messages.length ? "conversation" : "welcome"} open={!messages.length}>
          <summary className={`cursor-pointer rounded text-sm font-semibold ${focus}`}>Quick answers</summary>
          <div className="max-h-[28dvh] overflow-y-auto py-2">
            <div className="flex flex-wrap gap-2">
              {quickAnswers.map(topic => <button type="button" key={topic[0]} aria-pressed={selectedTopic === topic}
                onClick={async () => {
                  if (await chat.send(topic[0])) setSelectedTopic(topic);
                }}
                className={`rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary aria-pressed:bg-muted aria-pressed:font-semibold ${focus}`}>{topic[0]}</button>)}
            </div>
            <div aria-live="polite">{selectedTopic && <div className="mt-3 rounded-xl bg-muted p-3 text-sm">
              <p>Your question was sent to the portfolio assistant.</p>
              <Link to={selectedTopic[2]} onClick={close} className={`mt-2 inline-block rounded underline underline-offset-4 ${focus}`}>{selectedTopic[3]}</Link>
            </div>}</div>
          </div>
        </details>}
        <div ref={list} tabIndex={0} role="log" aria-label="Chat messages" aria-relevant="additions"
          onScroll={({ currentTarget: el }) => { follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40; }}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-background/35 p-4 focus-visible:outline-ring">
          {!messages.length && <div className="flex min-h-40 flex-1 flex-col items-center justify-center px-5 text-center">
            <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary"><RobotMascot compact /></div>
            {chatUnderDevelopment ? <div className="max-w-sm rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 shadow-sm">
              <h3 className="font-poppins font-semibold text-foreground">AI chat is under development</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Please check back later. The assistant will be available here soon.</p>
            </div> : <>
              <h3 className="font-poppins font-semibold">Hey! I’m E-Bot 👋</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Part of the Eshrak team. What are you working on?</p>
            </>}
          </div>}
          {messages.map(message => <div key={message.id} className={`flex items-end gap-2 ${message.sender === "visitor" ? "justify-end" : "justify-start"}`}>
            {message.sender !== "visitor" && <div className="mb-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">{message.sender === "owner" ? <UserRound size={15} /> : <Bot size={15} />}</div>}
            <div className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-sm ${message.sender === "visitor" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border border-border/70 bg-card"}`}>
              <p className={`mb-1 text-[11px] font-semibold uppercase tracking-wide ${message.sender === "visitor" ? "text-primary-foreground/75" : "text-primary"}`}>{labels[message.sender] || "E-Bot"}</p>
              <p className="whitespace-pre-wrap break-words text-sm leading-6"><ReplyText message={message} secondaryPhone={secondaryPhone} /></p>
            </div>
          </div>)}
        </div>
        {chatUnderDevelopment ? <div className="border-t border-border bg-card p-4">
          <p className="text-center text-xs font-medium text-muted-foreground">Chat messages are temporarily disabled.</p>
        </div> : <form onSubmit={submit} className="border-t border-border bg-card p-3">
          <div role="status" className="mb-2 min-h-4 text-xs text-muted-foreground">{[feedback, pollError].filter(Boolean).join(" ") || (sending ? "Sending your message…" : messages.length ? "You can leave a follow-up for the owner here." : "")}</div>
          {expired ? <button type="button" disabled={sending} className={`rounded px-2 py-2 underline ${focus}`} onClick={() => chat.reset()}>Start a new chat</button> :
            <div className="flex items-end gap-2">
              <textarea aria-label="Your message" placeholder="Ask E-Bot anything…" rows={2} maxLength={2000} value={draft}
                readOnly={sending} onChange={e => setDraft(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
                className={`min-w-0 flex-1 resize-none rounded-2xl border border-input bg-background px-4 py-3 text-base shadow-inner transition placeholder:text-muted-foreground/70 focus:border-primary ${focus}`} />
              <button type="submit" disabled={sending || !draft.trim()} aria-label={sending ? "Sending message" : "Send message"}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:translate-y-0 disabled:opacity-40 ${focus}`}><Send size={18} /></button>
            </div>}
        </form>}
      </div>
    </section>
  </aside>;
}

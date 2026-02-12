"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, RotateCcw } from "lucide-react";
import { CINEBOT_GREETING, CINEBOT_SUGGESTION_PROMPT, getResponse } from "@/lib/chatbot-responses";
import { MAP_EMBED_SRC } from "@/lib/map";

const WELCOME_BUBBLE_STORAGE_KEY = "skycinema-chatbot-welcome-seen";
const WELCOME_BUBBLE_DELAY_MS = 4500;
const WELCOME_BUBBLE_AUTO_HIDE_MS = 7000;

const CHIP_OPTIONS = [
  "Películas",
  "Horarios",
  "Promos",
  "¿Dónde están?",
  "Sugerencia",
  "Chiste",
  "Curiosidad",
];

type Message =
  | { role: "user"; text: string }
  | { role: "bot"; text: string }
  | { role: "bot"; map: true };

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: CINEBOT_GREETING },
  ]);
  const [input, setInput] = useState("");
  const [suggestionMode, setSuggestionMode] = useState<"idle" | "name" | "message">("idle");
  const [suggestionName, setSuggestionName] = useState("");
  const [suggestionMessage, setSuggestionMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  }, [messages]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(WELCOME_BUBBLE_STORAGE_KEY)) return;
    const showTimer = setTimeout(() => setShowWelcomeBubble(true), WELCOME_BUBBLE_DELAY_MS);
    const hideTimer = setTimeout(() => {
      setShowWelcomeBubble(false);
      sessionStorage.setItem(WELCOME_BUBBLE_STORAGE_KEY, "1");
    }, WELCOME_BUBBLE_DELAY_MS + WELCOME_BUBBLE_AUTO_HIDE_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const hideWelcomeBubble = () => {
    setShowWelcomeBubble(false);
    if (typeof window !== "undefined") sessionStorage.setItem(WELCOME_BUBBLE_STORAGE_KEY, "1");
  };

  const handleToggleOpen = () => {
    hideWelcomeBubble();
    setOpen((o) => !o);
  };

  const handleRefreshChat = () => {
    setMessages([{ role: "bot", text: CINEBOT_GREETING }]);
    setInput("");
    setSuggestionMode("idle");
    setSuggestionName("");
    setSuggestionMessage("");
  };

  const sendBotReply = (text: string, carteleraSummary?: string, promosSummary?: string) => {
    const result = getResponse(text, { carteleraSummary, promosSummary });
    setMessages((m) => [...m, { role: "bot", text: result.text }]);
    if (result.showMap) {
      setMessages((m) => [...m, { role: "bot", map: true }]);
    }
    if (result.text === CINEBOT_SUGGESTION_PROMPT) setSuggestionMode("name");
  };

  const fetchSummaries = async () => {
    let carteleraSummary: string | undefined;
    let promosSummary: string | undefined;
    try {
      const [c, p] = await Promise.all([
        fetch("/api/cartelera").then((r) => r.ok ? r.json() : []),
        fetch("/api/promos").then((r) => r.ok ? r.json() : []),
      ]);
      if (Array.isArray(c) && c.length > 0) {
        carteleraSummary = c.slice(0, 5).map((x: { Pelicula: string }) => x.Pelicula).join(", ");
      }
      if (Array.isArray(p) && p.length > 0) {
        promosSummary = p.slice(0, 3).map((x: { NombreCombo: string }) => x.NombreCombo).join(", ");
      }
    } catch {
      // ignore
    }
    return { carteleraSummary, promosSummary };
  };

  const sendWithText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (suggestionMode === "name") {
      setSuggestionName(trimmed);
      setInput("");
      setSuggestionMode("message");
      setMessages((m) => [...m, { role: "user", text: trimmed }]);
      setMessages((m) => [...m, { role: "bot", text: "Ahora escribí tu mensaje o consulta." }]);
      return;
    }

    if (suggestionMode === "message") {
      setSuggestionMessage(trimmed);
      setInput("");
      setMessages((m) => [...m, { role: "user", text: trimmed }]);
      setSending(true);
      try {
        const res = await fetch("/api/chatbot/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: suggestionName,
            mensaje: trimmed,
            origen: "chatbot",
          }),
        });
        if (res.ok) {
          setMessages((m) => [...m, { role: "bot", text: "Listo, ya recibimos tu mensaje. Te vamos a responder a la brevedad. ¡Gracias!" }]);
        } else {
          setMessages((m) => [...m, { role: "bot", text: "Hubo un error al enviar. Probá por el formulario de contacto en la página." }]);
        }
      } catch {
        setMessages((m) => [...m, { role: "bot", text: "Hubo un error. Probá por el formulario de contacto." }]);
      } finally {
        setSending(false);
        setSuggestionMode("idle");
        setSuggestionName("");
        setSuggestionMessage("");
      }
      return;
    }

    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    const { carteleraSummary, promosSummary } = await fetchSummaries();
    sendBotReply(trimmed, carteleraSummary, promosSummary);
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text && suggestionMode === "idle") return;
    await sendWithText(text);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop: blur + oscuro solo en viewports pequeños; al tocar se cierra */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none md:pointer-events-none"
              aria-hidden
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              className="fixed bottom-20 right-4 z-50 w-[calc(100vw-2rem)] max-w-[400px] flex flex-col rounded-2xl bg-slate-900 shadow-2xl overflow-hidden border border-slate-700/80 group"
            style={{ height: "min(75vh, 560px)", minHeight: "320px" }}
          >
            {/* Header - Voiceflow style */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700/80 bg-slate-800/60 shrink-0">
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-2 ring-slate-600">
                <img
                  src="/chatbot-avatar.png"
                  alt=""
                  className="w-full h-full object-cover object-top"
                  width={36}
                  height={36}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-100 text-[15px] truncate">PochoBot</p>
                <p className="text-xs text-emerald-400/90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden />
                  En línea
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={handleRefreshChat}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/80 transition-colors"
                  aria-label="Refrescar chat"
                  title="Refrescar chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/80 transition-colors"
                  aria-label="Cerrar chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 min-h-0"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {msg.role === "bot" && (
                    <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 mt-0.5">
                      <img
                        src="/chatbot-avatar.png"
                        alt=""
                        className="w-full h-full object-cover object-top"
                        width={28}
                        height={28}
                      />
                    </div>
                  )}
                  {"map" in msg && msg.map ? (
                    <div className="max-w-full w-full rounded-2xl rounded-bl-md overflow-hidden border border-slate-600/50 bg-slate-800/80">
                      <iframe
                        src={MAP_EMBED_SRC}
                        width="100%"
                        height="220"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mapa de ubicación"
                        className="w-full min-h-[180px]"
                      />
                    </div>
                  ) : (
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
                        msg.role === "user"
                          ? "bg-amber-400 text-[#0f172a] rounded-br-md shadow-sm"
                          : "bg-slate-700/90 text-slate-100 rounded-bl-md border border-slate-600/50"
                      }`}
                    >
                      {"text" in msg ? msg.text : ""}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Chips - opciones rápidas (Voiceflow style); en móvil se ocultan al enfocar el input para reducir ruido con el teclado */}
            {suggestionMode === "idle" &&
              messages.length > 0 &&
              messages[messages.length - 1].role === "bot" && (
                <div className="px-4 pb-2 shrink-0 group-focus-within:hidden md:group-focus-within:block">
                  <div className="flex flex-wrap gap-2">
                    {CHIP_OPTIONS.map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => sendWithText(label)}
                        disabled={sending}
                        className="px-3 py-1.5 rounded-full text-sm font-medium text-slate-200 bg-slate-700/80 border border-slate-600/80 hover:bg-slate-600/80 hover:border-slate-500/80 hover:text-slate-100 transition-colors disabled:opacity-50 disabled:pointer-events-none"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            {/* Input - pill style */}
            <div className="p-3 pt-2 border-t border-slate-700/80 bg-slate-800/40 shrink-0">
              <div className="flex items-center gap-2 rounded-full bg-slate-800 border border-slate-600/80 pl-4 pr-1.5 py-1.5 focus-within:border-amber-400/50 focus-within:ring-2 focus-within:ring-amber-400/20 transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder={
                    suggestionMode === "name"
                      ? "Tu nombre"
                      : suggestionMode === "message"
                        ? "Tu mensaje..."
                        : "Escribí un mensaje..."
                  }
                  className="flex-1 min-w-0 bg-transparent text-slate-100 placeholder-slate-500 text-[15px] focus:outline-none py-1.5"
                />
                <button
                  onClick={handleSend}
                  disabled={sending}
                  className="shrink-0 w-9 h-9 rounded-full bg-amber-400 text-[#0f172a] hover:bg-amber-300 disabled:opacity-50 disabled:pointer-events-none transition-colors flex items-center justify-center"
                  aria-label="Enviar"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showWelcomeBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 max-w-[220px] px-4 py-3 rounded-2xl rounded-br-md bg-slate-700 border border-slate-600 text-slate-100 text-sm shadow-xl"
            style={{
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
            }}
          >
            <p className="font-medium">¡Puedes chatear conmigo!</p>
            <div
              className="absolute -bottom-2 right-4 w-4 h-4 rotate-45 border-r border-b border-slate-600 bg-slate-700"
              aria-hidden
            />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={handleToggleOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full overflow-hidden bg-slate-800 shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center ring-2 ring-amber-400/50"
        aria-label="Abrir chat"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src="/chatbot-avatar.png"
          alt="PochoBot"
          className="w-full h-full object-cover object-top"
          width={56}
          height={56}
        />
      </motion.button>
    </>
  );
}

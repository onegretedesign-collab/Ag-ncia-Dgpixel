import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { DEFAULT_AGENCY_WHATSAPP } from '../data/seedProjects';
import {
  BOT_TYPING_DELAY_MS,
  INITIAL_BOT_ANSWERS,
  advanceBotConversation,
  buildBotWhatsAppUrl,
  getInputPlaceholderForStep,
  getQuickRepliesForStep,
  getWelcomeMessage,
  type BotAnswers,
  type BotStep,
  type ChatMessage,
} from '../utils/whatsappBotLogic';

interface WhatsAppBotWidgetProps {
  agencyWhatsApp?: string;
}

export function WhatsAppBotWidget({
  agencyWhatsApp = DEFAULT_AGENCY_WHATSAPP,
}: WhatsAppBotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [step, setStep] = useState<BotStep>('ask_name');
  const [answers, setAnswers] = useState<BotAnswers>(INITIAL_BOT_ANSWERS);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const typingTimerRef = useRef<number | null>(null);
  const pendingBotReplyRef = useRef<{ nextStep: BotStep; botMessage: string } | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const clearTypingTimer = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  // Deliver a bot message after the natural 600ms "digitando..." animation
  const scheduleBotReply = (botMessage: string, nextStep: BotStep) => {
    clearTypingTimer();
    setIsTyping(true);
    pendingBotReplyRef.current = { nextStep, botMessage };

    typingTimerRef.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${prev.length}`,
          sender: 'bot',
          text: botMessage,
        },
      ]);
      setStep(nextStep);
      setIsTyping(false);
      pendingBotReplyRef.current = null;
      typingTimerRef.current = null;
    }, BOT_TYPING_DELAY_MS);
  };

  useEffect(() => {
    return () => {
      clearTypingTimer();
    };
  }, []);

  // Auto-scroll message feed whenever new messages, typing state, or open state change
  useEffect(() => {
    if (!isOpen) return;
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [isOpen, messages, isTyping, step]);

  // Focus text input gently on desktop when chat opens or bot finishes replying
  useEffect(() => {
    if (!isOpen || isTyping || step === 'done') return;
    if (window.innerWidth >= 768) {
      inputRef.current?.focus();
    }
  }, [isOpen, isTyping, step]);

  // Close with Escape key without losing conversation progress
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleOpenChat = () => {
    setIsOpen(true);

    if (!hasOpenedOnce) {
      setHasOpenedOnce(true);
      scheduleBotReply(getWelcomeMessage(), 'ask_name');
      return;
    }

    // If the user closed while the bot was mid-typing and reopened, flush cleanly if needed
    if (isTyping && pendingBotReplyRef.current && typingTimerRef.current === null) {
      const pending = pendingBotReplyRef.current;
      scheduleBotReply(pending.botMessage, pending.nextStep);
    }
  };

  const handleCloseChat = () => {
    setIsOpen(false);
  };

  const handleUserReply = (rawText: string) => {
    if (isTyping || step === 'done') return;
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const transition = advanceBotConversation(step, answers, trimmed);
    if (!transition) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}-${prev.length}`,
        sender: 'user',
        text: trimmed,
      },
    ]);
    setAnswers(transition.nextAnswers);
    setInputValue('');
    scheduleBotReply(transition.botMessage, transition.nextStep);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleUserReply(inputValue);
  };

  const handleResetConversation = () => {
    clearTypingTimer();
    pendingBotReplyRef.current = null;
    setMessages([]);
    setAnswers(INITIAL_BOT_ANSWERS);
    setStep('ask_name');
    setInputValue('');
    setHasOpenedOnce(true);
    scheduleBotReply(getWelcomeMessage(), 'ask_name');
  };

  const quickReplies = !isTyping && messages.length > 0 ? getQuickRepliesForStep(step) : [];
  const whatsappUrl = buildBotWhatsAppUrl(answers, agencyWhatsApp);
  const showUnreadBadge = !isOpen && step !== 'done';

  return (
    <div
      data-testid="whatsapp-bot-root"
      className="pointer-events-none fixed right-3 bottom-3 left-3 z-[60] flex flex-col items-end sm:right-6 sm:bottom-6 sm:left-auto"
    >
      {/* Floating Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Atendimento Agência DGPIXEL"
          data-testid="whatsapp-bot-window"
          className="pointer-events-auto mb-3 flex max-h-[min(560px,calc(100dvh-24px))] w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0E] text-white shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#121217] px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF6B1A] text-[#08080A] shadow-[0_6px_18px_rgba(255,107,26,0.35)]"
              >
                <MessageCircle className="h-5 w-5 stroke-[2.25]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display truncate text-sm font-bold tracking-tight text-white">
                  Agência DGPIXEL
                </h2>
                <p className="truncate text-xs font-medium text-[#D4D7E0]">
                  <span className="text-[#25D366]">Online</span> • responde na hora
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseChat}
              aria-label="Fechar atendimento"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#B2B7C4] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Conversation Messages */}
          <div
            aria-live="polite"
            data-testid="whatsapp-bot-messages"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={
                    msg.sender === 'user'
                      ? 'max-w-[84%] rounded-2xl rounded-br-sm bg-[#FF6B1A] px-3.5 py-2.5 text-sm leading-relaxed font-medium text-[#08080A] shadow-[0_6px_18px_rgba(255,107,26,0.22)]'
                      : 'max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#16161D] px-3.5 py-2.5 text-sm leading-relaxed text-white'
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* 600ms Typing Indicator */}
            {isTyping && (
              <div
                data-testid="whatsapp-bot-typing"
                className="flex justify-start"
                aria-label="Agência DGPIXEL está digitando"
              >
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-white/10 bg-[#16161D] px-3.5 py-2.5 text-xs font-medium text-[#C5C9D4]">
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span className="bot-typing-dot h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                    <span className="bot-typing-dot bot-typing-dot-2 h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                    <span className="bot-typing-dot bot-typing-dot-3 h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                  </span>
                  <span>digitando...</span>
                </div>
              </div>
            )}

            {/* Quick Reply Buttons */}
            {quickReplies.length > 0 && (
              <div
                data-testid="whatsapp-bot-quick-replies"
                className="flex flex-wrap gap-2 pt-1"
              >
                {quickReplies.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleUserReply(option)}
                    className="min-h-10 rounded-xl border border-[#FF6B1A]/60 bg-[#15151C] px-3.5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Final WhatsApp CTA */}
            {step === 'done' && !isTyping && (
              <div className="space-y-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-bot-cta"
                  className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-[#05200E] shadow-[0_10px_28px_rgba(37,211,102,0.3)] transition-colors duration-150 hover:bg-[#2CE070] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.88-9.91 9.88Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                  </svg>
                  <span>Continuar no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleResetConversation}
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-[#A3A8B5] transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Iniciar novo orçamento</span>
                </button>
              </div>
            )}

            <div ref={scrollAnchorRef} />
          </div>

          {/* Input Bar */}
          {step !== 'done' && (
            <form
              onSubmit={handleFormSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-white/10 bg-[#121217] px-3 py-3"
            >
              <label htmlFor="dgpixel-bot-input" className="sr-only">
                Digite sua resposta
              </label>
              <input
                id="dgpixel-bot-input"
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                disabled={isTyping}
                placeholder={getInputPlaceholderForStep(step)}
                autoComplete="off"
                className="min-h-11 flex-1 rounded-xl border border-white/12 bg-[#0B0B0E] px-3.5 py-2 text-sm text-white placeholder-[#8D93A3] transition-colors focus:border-[#FF6B1A] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                aria-label="Enviar resposta"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B1A] text-[#08080A] transition-colors duration-150 hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      )}

      {/* Floating Orange Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpenChat}
          aria-label="Abrir atendimento da Agência DGPIXEL"
          data-testid="whatsapp-bot-launcher"
          className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B1A] text-white shadow-[0_14px_34px_rgba(255,107,26,0.45)] transition-transform duration-150 hover:scale-105 hover:bg-[#FF7F33] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
        >
          <MessageCircle className="h-7 w-7 fill-current/15 stroke-[2.15]" aria-hidden="true" />

          {showUnreadBadge && (
            <span
              data-testid="whatsapp-bot-badge"
              aria-hidden="true"
              className="absolute -top-1 -right-1 flex h-5.5 min-w-5.5 items-center justify-center rounded-full border-2 border-[#0B0B0E] bg-white px-1 text-[11px] leading-none font-extrabold text-[#0B0B0E] tabular-nums shadow-sm"
            >
              1
            </span>
          )}
        </button>
      )}
    </div>
  );
}

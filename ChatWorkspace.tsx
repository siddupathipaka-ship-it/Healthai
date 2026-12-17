import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUp,
  Check,
  Copy,
  HeartPulse,
  Loader2,
  MessageSquarePlus,
  Pill,
  Salad,
  ShieldAlert,
  Stethoscope,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AppSection,
  ChatMessage,
  ChatSession,
  ChatTopic,
  SupportedLanguage,
} from '../types';
import type { HealthAiStrings } from '../data/translations';
import { MarkdownText } from './MarkdownText';

interface ChatWorkspaceProps {
  messages: ChatMessage[];
  sessions: ChatSession[];
  activeSessionId: string | null;
  activeTopic: ChatTopic;
  onSelectTopic: (topic: ChatTopic) => void;
  onSendMessage: (text: string, topicOverride?: ChatTopic) => void;
  onNewChat: () => void;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  isStreaming: boolean;
  isAuthenticated: boolean;
  language: SupportedLanguage;
  strings: HealthAiStrings;
  onNavigateSection: (section: AppSection) => void;
}

const TOPIC_ITEMS: Array<{
  id: ChatTopic;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'general', icon: HeartPulse },
  { id: 'symptoms', icon: Stethoscope },
  { id: 'medicines', icon: Pill },
  { id: 'diet', icon: Salad },
  { id: 'nutrition', icon: Activity },
  { id: 'emergency', icon: ShieldAlert },
];

export const ChatWorkspace: React.FC<ChatWorkspaceProps> = ({
  messages,
  sessions,
  activeSessionId,
  activeTopic,
  onSelectTopic,
  onSendMessage,
  onNewChat,
  onSelectSession,
  onDeleteSession,
  isStreaming,
  isAuthenticated,
  language,
  strings,
  onNavigateSection,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isStreaming) return;
    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    if (speakingId === id) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    const cleanText = text.replace(/[*#`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    synth.speak(utterance);
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-3.5rem)] max-w-[1440px] flex-col lg:grid lg:grid-cols-[288px_1fr]">
      {/* Left Sidebar: Chat History + Safety Boundary */}
      <aside className="hidden lg:flex flex-col justify-between border-r border-emerald-100 bg-white p-4">
        <div className="flex min-h-0 flex-1 flex-col">
          <button
            type="button"
            disabled={isStreaming}
            onClick={onNewChat}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>{strings.chat.newChat}</span>
          </button>

          <h2 className="mt-5 font-display text-xs font-semibold text-slate-500">
            {strings.chat.historyTitle}
          </h2>

          <div className="clinical-scroll mt-2 flex-1 space-y-1 overflow-y-auto pr-1">
            {!isAuthenticated ? (
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                {strings.chat.guestHistoryNote}
              </p>
            ) : sessions.length === 0 ? (
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                {strings.chat.noHistory}
              </p>
            ) : (
              sessions.map((session) => {
                const selected = session.id === activeSessionId;
                return (
                  <div
                    key={session.id}
                    className={`group flex items-center justify-between gap-1 rounded-xl px-2.5 py-2 transition-colors ${
                      selected ? 'bg-emerald-50 text-emerald-900' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSession(session.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate text-xs font-semibold">{session.title}</div>
                      {session.lastMessagePreview && (
                        <div className="truncate text-[11px] text-slate-500">
                          {session.lastMessagePreview}
                        </div>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={strings.chat.deleteChat}
                      onClick={() => onDeleteSession(session.id)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 transition-opacity"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950">
          {strings.chat.safetyBoundaryNote}
        </div>
      </aside>

      {/* Main Chat Stage */}
      <section className="flex min-h-0 flex-1 flex-col bg-slate-50">
        {/* Sub-bar: Topics + New Chat on Mobile */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {TOPIC_ITEMS.map(({ id, icon: Icon }) => {
              const selected = activeTopic === id;
              const isEmergency = id === 'emergency';
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTopic(id)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? isEmergency
                        ? 'bg-red-600 text-white'
                        : 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{strings.chat.topics[id]}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={isStreaming}
            onClick={onNewChat}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50 lg:hidden"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-emerald-600" />
            <span>{strings.chat.newChat}</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="clinical-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-5">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-emerald-700">{strings.tagline}</p>
                  <h1 className="mt-1 text-balance font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {strings.chat.welcomeHeadline}
                  </h1>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                    {strings.chat.welcomeSubtext}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {strings.chat.starters.map((starter, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSendMessage(starter.prompt, starter.topic)}
                      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-emerald-50/40 p-4 text-left transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                    >
                      <span className="font-display text-sm font-semibold text-slate-900 group-hover:text-emerald-800">
                        {starter.label}
                      </span>
                      <span className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {starter.prompt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    {!isUser && msg.isEmergency && (
                      <div className="mb-2.5 w-full rounded-xl border border-red-200 bg-red-50 p-4">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <div className="flex-1">
                            <h3 className="font-display text-sm font-bold text-red-900">
                              {strings.chat.emergencyAlertTitle}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-red-800">
                              {strings.chat.emergencyAlertBody}
                            </p>
                            <button
                              type="button"
                              onClick={() => onNavigateSection('symptoms')}
                              className="mt-2.5 inline-flex min-h-[36px] items-center rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                            >
                              {strings.nav.symptoms}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div
                      className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3.5 ${
                        isUser
                          ? 'bg-emerald-600 text-white'
                          : msg.isError
                            ? 'border border-red-200 bg-red-50 text-red-900'
                            : 'border border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap text-[15px] leading-relaxed">
                          {msg.text}
                        </p>
                      ) : msg.text ? (
                        <MarkdownText content={msg.text} />
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                          <span>{strings.chat.thinkingLabel}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center gap-3 px-1 text-xs text-slate-500">
                      {msg.timestamp && <span className="tabular-nums">{msg.timestamp}</span>}
                      {!isUser && msg.text && !msg.isError && (
                        <>
                          {msg.timestamp && <span aria-hidden="true">·</span>}
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.text)}
                            className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-emerald-700"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                                <span>{strings.chat.copiedText}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>{strings.chat.copyText}</span>
                              </>
                            )}
                          </button>
                          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
                            <>
                              <span aria-hidden="true">·</span>
                              <button
                                type="button"
                                onClick={() => handleSpeak(msg.id, msg.text)}
                                className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-emerald-700"
                              >
                                {speakingId === msg.id ? (
                                  <>
                                    <VolumeX className="h-3.5 w-3.5 text-emerald-600" />
                                    <span>{strings.chat.stopSpeaking}</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="h-3.5 w-3.5" />
                                    <span>{strings.chat.speakText}</span>
                                  </>
                                )}
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={scrollEndRef} />
          </div>
        </div>

        {/* Bottom Input Composer */}
        <div className="border-t border-slate-200 bg-white px-4 py-3 sm:px-6">
          <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
            <div className="flex items-end gap-2.5 rounded-2xl border border-slate-300 bg-white p-2 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-500/20">
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputValue}
                onChange={handleTextareaChange}
                onKeyDown={handleKeyDown}
                placeholder={strings.chat.placeholder}
                aria-label={strings.chat.placeholder}
                className="clinical-scroll max-h-[140px] min-h-[42px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isStreaming}
                aria-label={strings.chat.sendButton}
                className="inline-flex h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <span className="hidden sm:inline">{strings.chat.sendButton}</span>
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-500">
              {strings.chat.safetyBoundaryNote}
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

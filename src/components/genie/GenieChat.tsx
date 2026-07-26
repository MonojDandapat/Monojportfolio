import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, RefreshCw, Volume2, VolumeX, Cpu, Bot, MessageSquare } from 'lucide-react';
import { ChatMessage, Message } from './ChatMessage';
import { genieAudio } from './GenieAudio';

interface GenieChatProps {
  isOpen: boolean;
  isDarkMode: boolean;
  messages: Message[];
  isLoading: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  "Tell me about Monoj's top VLSI & FPGA projects",
  "What are his key engineering skills & education?",
  "Where do contact form messages go?",
  "Show me his achievements & certifications"
];

export const GenieChat: React.FC<GenieChatProps> = ({
  isOpen,
  isDarkMode,
  messages,
  isLoading,
  isMuted,
  onToggleMute,
  onSendMessage,
  onClearChat,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    genieAudio.playSparkle();
    onSendMessage(input.trim());
    setInput('');
  };

  const handlePromptClick = (prompt: string) => {
    if (isLoading) return;
    genieAudio.playSparkle();
    onSendMessage(prompt);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30 }}
      transition={{ type: 'spring', damping: 22, stiffness: 280 }}
      className="w-[92vw] sm:w-[400px] h-[540px] max-h-[80vh] rounded-2xl border border-zinc-800 shadow-[0_16px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden backdrop-blur-2xl bg-zinc-950/95 text-slate-100 z-40"
    >
      {/* Top Header */}
      <div className="p-3.5 border-b border-zinc-800/80 bg-zinc-900/90 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="p-1.5 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-amber-400 text-slate-950 shadow-md">
              <Sparkles className="h-4 w-4 text-slate-950 animate-pulse" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-950 animate-ping" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-xs tracking-wide text-white">
                Monoj's AI Assistant
              </h3>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-semibold rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                Gemini 3.1 Pro
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-0.5 flex items-center gap-1">
              <Cpu className="h-3 w-3 text-cyan-400" />
              <span>Magical Thinking High</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleMute}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-cyan-300 hover:bg-zinc-800 transition-colors"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-cyan-400" />}
          </button>
          <button
            type="button"
            onClick={onClearChat}
            title="Clear Conversation"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-cyan-300 hover:bg-zinc-800 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close Chat"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Genie Greeting Banner */}
      <div className="bg-cyan-950/30 border-b border-cyan-500/20 px-3.5 py-2 flex items-center gap-2">
        <div className="shrink-0 text-cyan-400">
          <Bot className="h-3.5 w-3.5 animate-bounce" />
        </div>
        <p className="text-[11px] text-cyan-200/90 leading-tight font-medium">
          "Hello! I am Monoj's AI Assistant. Ask me anything about his projects, skills, education, experience, or contact information."
        </p>
      </div>

      {/* Chat Messages Scrolling Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 font-sans scrollbar-thin scrollbar-thumb-amber-500/20">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} isDarkMode={isDarkMode} />
        ))}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs text-cyan-300 my-2">
            <div className="shrink-0 h-8 w-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-amber-300 animate-spin" />
              </div>
            </div>
            <div className="p-3 rounded-2xl rounded-tl-none bg-slate-900/90 border border-cyan-500/30 text-xs flex items-center gap-2 shadow-md">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <span className="font-mono text-[11px] text-amber-200">The Genie is consulting the magical scrolls...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div className="px-3 py-2 border-t border-zinc-800/80 bg-zinc-950/80 overflow-x-auto no-scrollbar flex items-center gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handlePromptClick(prompt)}
            disabled={isLoading}
            className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-medium bg-zinc-900 hover:bg-cyan-950 border border-zinc-800 hover:border-cyan-500/50 text-zinc-300 hover:text-cyan-200 transition-all cursor-pointer shadow-sm"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={handleSubmit}
        className="p-2.5 border-t border-zinc-800/80 bg-zinc-950 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Genie about skills, projects, resume, contact..."
          disabled={isLoading}
          className="flex-1 rounded-xl px-3.5 py-2 text-xs bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </motion.div>
  );
};

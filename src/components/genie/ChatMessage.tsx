import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, User, Copy, Check, Sparkles } from 'lucide-react';

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface ChatMessageProps {
  message: Message;
  isDarkMode: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isDarkMode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isAssistant = message.sender === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 my-2.5 ${isAssistant ? 'justify-start' : 'justify-end'}`}
    >
      {/* Assistant Genie Icon Avatar */}
      {isAssistant && (
        <div className="shrink-0 h-8 w-8 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-amber-400 p-0.5 shadow-lg shadow-cyan-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-300">
            <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
          </div>
        </div>
      )}

      {/* Message Content Bubble */}
      <div className={`relative group max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-md backdrop-blur-md transition-all ${
        isAssistant
          ? 'bg-zinc-900/90 border border-zinc-800 text-zinc-100 rounded-tl-none shadow-black/40'
          : 'bg-gradient-to-r from-cyan-500 to-sky-500 text-zinc-950 font-semibold rounded-tr-none shadow-cyan-500/20'
      }`}>
        {/* Glow Header Accent for Assistant */}
        {isAssistant && (
          <div className="flex items-center justify-between mb-1 pb-1 border-b border-zinc-800">
            <span className="font-semibold text-[11px] text-cyan-300 flex items-center gap-1">
              ✨ Monoj's AI Assistant
            </span>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy Message"
              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-cyan-300 transition-all"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
        )}

        {/* Message Text */}
        <div className="whitespace-pre-wrap font-sans text-xs sm:text-[13px]">
          {message.text}
        </div>

        {/* Timestamp */}
        <div className={`text-[10px] mt-1 text-right font-mono ${
          isAssistant ? 'text-zinc-500' : 'text-zinc-950/80 font-bold'
        }`}>
          {message.timestamp}
        </div>
      </div>

      {/* User Icon Avatar */}
      {!isAssistant && (
        <div className="shrink-0 h-7 w-7 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center text-xs shadow-md">
          <User className="h-3.5 w-3.5" />
        </div>
      )}
    </motion.div>
  );
};

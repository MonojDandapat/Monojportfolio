import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MagicLamp } from './genie/MagicLamp';
import { Genie } from './genie/Genie';
import { SmokeEffect } from './genie/SmokeEffect';
import { MagicParticles } from './genie/MagicParticles';
import { GenieChat } from './genie/GenieChat';
import { Message } from './genie/ChatMessage';
import { genieAudio } from './genie/GenieAudio';

interface AIChatbotProps {
  isDarkMode: boolean;
}

export default function AIChatbot({ isDarkMode }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isEmerging, setIsEmerging] = useState(false);
  const [isVanishing, setIsVanishing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-genie',
      sender: 'assistant',
      text: "✨ Greetings! I am Monoj's AI Genie, summoned to assist you. Ask me anything about his VLSI/FPGA engineering projects, technical skills, education, experience, achievements, resume, or contact details!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const handleToggleMute = () => {
    const muted = genieAudio.toggleMute();
    setIsMuted(muted);
  };

  const handleLampClick = () => {
    if (isOpen) return;

    // Trigger lamp click sound & shake
    genieAudio.playLampClick();
    setIsShaking(true);

    setTimeout(() => {
      setIsShaking(false);
      genieAudio.playMagicWhoosh();
      genieAudio.playGenieAppearance();
      setIsEmerging(true);
      setIsOpen(true);

      setTimeout(() => {
        setIsEmerging(false);
      }, 1000);
    }, 600);
  };

  const handleCloseChat = () => {
    setIsVanishing(true);
    genieAudio.playMagicWhoosh();

    setTimeout(() => {
      setIsOpen(false);
      setIsVanishing(false);
    }, 800);
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Custom handler for contact form query
      const lowerText = textToSend.toLowerCase();
      if (
        lowerText.includes('where') &&
        (lowerText.includes('msg') || lowerText.includes('message') || lowerText.includes('send') || lowerText.includes('contact'))
      ) {
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'assistant',
              text: "📥 **Where do contact messages go?**\n\nWhen anyone submits a message through the **Contact Form** on Monoj's portfolio, it is saved directly and Monoj is notified via email or direct contact!",
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          setIsLoading(false);
          genieAudio.playSparkle();
        }, 500);
        return;
      }

      // Call backend Gemini AI endpoint
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: textToSend,
          messages: messages.concat(userMsg).map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            content: m.text,
          })),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ message: res.statusText }));
        console.error(`Gemini Chat API HTTP ${res.status} Error:`, errData);

        let userErrorText = "I couldn't complete the request right now.";
        if (res.status === 500 && errData.error === 'Missing GEMINI_API_KEY') {
          userErrorText = "⚠️ Gemini API key is not configured in project settings. Please set GEMINI_API_KEY to activate live AI answers! In the meantime, you can leave a direct message in the Contact section.";
        } else if (res.status === 401 || res.status === 403) {
          userErrorText = `⚠️ Authentication Error (${res.status}): Invalid or unauthorized Gemini API key. Check console for details.`;
        } else if (res.status === 429) {
          userErrorText = `⚠️ Rate limit reached (${res.status}). Please wait a few seconds and try again.`;
        } else if (errData.message) {
          userErrorText = `⚠️ AI Service Error (${res.status}): ${errData.message}`;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'assistant',
            text: userErrorText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        return;
      }

      const data = await res.json();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "I am happy to assist you with any information regarding Monoj's engineering portfolio!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      genieAudio.playSparkle();
    } catch (err: any) {
      console.error('Failed to communicate with AI server:', err?.message || err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: `Unable to connect to AI server: ${err?.message || 'Network error'}. You can also send Monoj a direct message using the Contact section below!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'assistant',
        text: "Conversation cleared! How else may I assist you with Monoj's portfolio?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Active Particle & Smoke Effect Layer */}
      <div className="relative w-full h-0 pointer-events-none">
        <MagicParticles
          active={isOpen}
          intensity={isShaking ? 'burst' : isOpen ? 'active' : 'idle'}
          className="bottom-0 right-0 w-64 h-72"
        />
        <SmokeEffect
          active={isOpen}
          isEmerging={isEmerging || isShaking}
          className="bottom-0 right-0 w-64 h-72"
        />
      </div>

      {/* Floating Genie & Chat Window Container */}
      <div className="flex flex-col md:flex-row items-end md:items-center gap-2 sm:gap-4 pointer-events-auto">
        {/* Floating Genie (visible when chat is open or emerging) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 50 }}
              transition={{ duration: 0.5 }}
              className="order-1 md:order-1 flex flex-col items-center"
            >
              <Genie
                isEmerging={isEmerging}
                isSpeaking={isLoading}
                isVanishing={isVanishing}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div className="order-2 md:order-2">
              <GenieChat
                isOpen={isOpen}
                isDarkMode={isDarkMode}
                messages={messages}
                isLoading={isLoading}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onSendMessage={handleSendMessage}
                onClearChat={handleClearChat}
                onClose={handleCloseChat}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Aladdin Magic Lamp (Always anchored at bottom right) */}
        <div className="order-3 mt-2">
          <MagicLamp
            isOpen={isOpen}
            isShaking={isShaking}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onClick={handleLampClick}
          />
        </div>
      </div>
    </div>
  );
}

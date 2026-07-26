import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (err) {
      console.error('Failed to initialize Gemini AI client:', err);
    }
  }

  // API Route for AI Chatbot
  app.post('/api/chat', async (req, res) => {
    const { messages, userPrompt } = req.body || {};
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.warn('/api/chat: GEMINI_API_KEY environment variable is missing.');
      return res.status(500).json({
        error: 'Missing GEMINI_API_KEY',
        message: 'GEMINI_API_KEY environment variable is not configured. Please add GEMINI_API_KEY in project settings or environment variables.'
      });
    }

    const systemInstruction = `You are an AI Portfolio Assistant representing Monoj Dandapat, an Electronics & Telecommunication Engineering student at Dr. B.C. Roy Engineering College, Durgapur, WB, India.
Your task is to answer questions from visitors, recruiters, and engineering hiring managers concisely, accurately, and professionally.

Owner Information:
- Name: Monoj Dandapat
- Title: Electronics & Telecommunication Engineer
- Email: manojdandapat46@gmail.com
- Location: Durgapur, WB, India
- LinkedIn: https://www.linkedin.com/in/monoj-dandapat-2ba7a025b/
- GitHub: https://github.com/MonojDandapat

Core Specializations & Skills:
1. Hardware Description Languages: SystemVerilog, Verilog RTL, VHDL.
2. FPGA & Hardware Development: Xilinx Vivado, Artix-7 FPGA, RTL Synthesis, Static Timing Analysis (STA).
3. Semiconductor Physics & EDA: Semiconductor Device Physics, ModelSim/QuestaSim, LTspice & HSpice.
4. Embedded Systems: ESP32, ESP8266, Arduino Nano, C/C++, Microcontrollers, Sensor Interfacing & IoT.
5. Software & Web: Python, JavaScript/TypeScript, React, Node.js, Express, Tailwind CSS, SQLite/Supabase.

Key Projects:
- Mini AQI Meter: Smart IoT Air Quality Monitoring System using ESP32, MQ135 sensor, OLED display.
- FPGA Digital Electronics: Combinational digital circuits (MUX, Comparators, Gray-to-Binary, Full Adders/Subtractors) simulated in Verilog HDL via Xilinx Vivado.
- Smart Forest Fire Detection System: Arduino Nano-based IoT safety system with flame/MQ gas sensors and auto water pump relay.
- Smart Mining Safety Mask: ESP32 wearable mask with MQ-4, MQ-7, PMSA003 for methane, CO, and dust monitoring in coal mines.
- VLSI Design & EDA Simulation Suite: LTspice & Python suite for BJT Common-Base characteristics simulation and layout netlist partitioning.
- Engineering Portfolio Website: Full-stack React + TypeScript + Express + Supabase app with Admin Panel for managing messages.

Where Contact Messages Go:
- When visitors submit a message using the Contact form on the website, it is stored directly in Supabase database and displayed inside the Admin Panel under the Messages tab. The portfolio owner (Monoj) can log in to view and manage all messages.

Tone & Format:
- Be friendly, polite, confident, and professional.
- Use clear bullet points or short paragraphs for readability.`;

    // Process and format message history for Gemini API
    let rawList: Array<{ role: string; text: string }> = [];
    if (messages && Array.isArray(messages) && messages.length > 0) {
      rawList = messages
        .map((m: any) => ({
          role: m.role === 'user' ? 'user' : 'model',
          text: String(m.text || m.content || '').trim(),
        }))
        .filter((m) => m.text.length > 0);
    } else if (userPrompt) {
      rawList = [{ role: 'user', text: String(userPrompt).trim() }];
    }

    // Drop leading 'model' messages because Gemini API requires contents to start with 'user'
    while (rawList.length > 0 && rawList[0].role === 'model') {
      rawList.shift();
    }

    // Combine consecutive messages from same role to ensure strict alternating sequence
    const alternatingContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
    for (const msg of rawList) {
      const role = msg.role === 'user' ? 'user' : 'model';
      if (alternatingContents.length > 0 && alternatingContents[alternatingContents.length - 1].role === role) {
        alternatingContents[alternatingContents.length - 1].parts[0].text += `\n${msg.text}`;
      } else {
        alternatingContents.push({
          role,
          parts: [{ text: msg.text }],
        });
      }
    }

    const contents = alternatingContents.length > 0
      ? alternatingContents
      : [{ role: 'user' as const, parts: [{ text: userPrompt || 'Hello! Introduce yourself.' }] }];

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text || "Thank you for reaching out! Feel free to ask any question about Monoj's engineering portfolio or experience.";
      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Gemini Chat API Error:', error?.message || error);
      const statusCode = error?.status || error?.statusCode || 500;
      return res.status(statusCode).json({
        error: error?.name || 'GeminiAPIError',
        message: error?.message || String(error),
        code: statusCode,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

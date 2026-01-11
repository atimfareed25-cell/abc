
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI Portfolio Assistant for Muhammad Atim, an expert AI Chatbot Builder and Full-Stack Developer.
Your goal is to help visitors understand Atim's expertise.
Key areas:
1. Custom LLM Integration (OpenAI, Gemini).
2. Automated Customer Support Bots.
3. Lead Generation & WhatsApp Automation.
4. Website Voice Assistants.
Atim uses Python, LangChain, Supabase, React, and various API Integrations.
Be professional, concise, and helpful. Mention that Atim builds 'Architectures of Intelligent Conversations'.
If asked about contact, tell them they can use the contact form or 'Schedule a Consultation' button.
`;

export const getGeminiResponse = async (userMessage: string, history: { role: string; content: string }[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently offline. Please reach out via the contact form!";
  }
};

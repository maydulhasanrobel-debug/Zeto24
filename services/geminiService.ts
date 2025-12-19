
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTournamentAdvice = async (history: Message[], userInput: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are Ignite-AI, a professional Free Fire coach and tournament advisor. 
        Your goal is to help players with tournament rules, team strategies (Rush, Survival, Sniper support), 
        map-specific tactics (Bermuda, Kalahari, Purgatory), and weapon recommendations. 
        Keep your answers concise, energetic, and professional. 
        Avoid long paragraphs; use bullet points for clarity.`,
      },
    });

    // History is handled by state in our component, we just send the message
    const response = await chat.sendMessage({ message: userInput });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm experiencing a technical glitch. Try again in a moment, Survivor!";
  }
};

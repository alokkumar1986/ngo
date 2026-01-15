
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getImpactAssistantResponse = async (userPrompt: string) => {
  if (!API_KEY) {
    return "The Impact Assistant is currently unavailable. Please contact us directly.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an AI assistant for "Unnati Odisha", an NGO dedicated to the development of Odisha, India. 
        Your goal is to answer questions about our initiatives: Education (Shiksha Jyoti), Health (Nua Jiban), Sustainability (Green Odisha), and Women Empowerment (Swayamsiddha).
        Be professional, compassionate, and inspiring. Keep answers concise. If you don't know something, suggest contacting the team.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. How else can I help you today?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Please try again later.";
  }
};

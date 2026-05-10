import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const translateText = async (
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> => {
  if (!text) return "";
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Translate the following text from ${sourceLang} to ${targetLang}. Only provide the translation, no extra commentary:\n\n${text}`,
    });
    
    return response.text?.trim() || "Translation unavailable.";
  } catch (error) {
    console.error("Translation error:", error);
    return "Error: Translation failed.";
  }
};

export const detectLanguage = async (text: string): Promise<string> => {
  if (!text || text.length < 5) return "Detecting...";
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Identify the language of the following text. Respond with ONLY the language name (e.g., "English", "French", "Japanese"):\n\n${text}`,
    });
    
    return response.text?.trim() || "Unknown";
  } catch (error) {
    console.error("Detection error:", error);
    return "Unknown";
  }
};

import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const sendMessageToGemini = async (
  message: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const ai = getClient();
    
    // We use gemini-3-flash-preview for fast, low-latency text responses suitable for a chatbot
    const modelId = 'gemini-3-flash-preview'; 

    const chat = ai.chats.create({
        model: modelId,
        config: {
            systemInstruction: AI_SYSTEM_INSTRUCTION,
            temperature: 0.7, // Balance between creative and factual
            maxOutputTokens: 500, // Keep answers concise
        },
        history: history
    });

    const result = await chat.sendMessage({
        message: message
    });

    return result.text || "Xin lỗi, tôi chưa thể trả lời câu hỏi này ngay bây giờ.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hiện tại hệ thống đang bận, vui lòng thử lại sau.";
  }
};

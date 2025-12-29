import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid immediate crash, handle runtime check later
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    return "Opa! Parece que a chave da API não foi configurada neste ambiente de demonstração. Por favor, configure a API_KEY para conversar comigo.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Desculpe, não consegui processar sua resposta agora.";
  } catch (error) {
    console.error("Erro ao comunicar com Gemini:", error);
    return "Desculpe, estou com dificuldades técnicas no momento. Tente novamente mais tarde.";
  }
};

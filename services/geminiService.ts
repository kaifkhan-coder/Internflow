import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API_KEY is missing in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const solveQueryWithAI = async (queryTitle: string, queryDescription: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "AI Service Unavailable: API Key missing.";

  try {
    const prompt = `
      You are an expert technical mentor for computer science interns.
      Please answer the following student query concisely and clearly.
      
      Title: ${queryTitle}
      Description: ${queryDescription}
      
      Provide code examples if necessary.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to get AI response. Please try again later.";
  }
};
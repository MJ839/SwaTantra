
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generatePostCaption = async (topic: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return `This is a great post about ${topic}! #awesome`;
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, engaging social media caption for a post about "${topic}". Include 2-3 relevant hashtags.`,
      config: {
        temperature: 0.7,
        topP: 1,
        topK: 32,
        maxOutputTokens: 100,
        thinkingConfig: { thinkingBudget: 100 }
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating caption with Gemini:", error);
    return "Failed to generate AI caption. Please try again.";
  }
};

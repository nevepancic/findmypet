
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const suggestBreed = async (imageData: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: imageData, mimeType: 'image/jpeg' } },
          { text: "Identify the breed of this pet. Return only the breed name." }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error suggesting breed:", error);
    return null;
  }
};

export const enhanceDescription = async (details: { breed: string, markings?: string, colors: string[] }) => {
  try {
    const prompt = `Write a short, heart-warming but clear descriptive paragraph for a lost pet report. Breed: ${details.breed}, Colors: ${details.colors.join(', ')}, Special markings: ${details.markings || 'None'}. Keep it under 60 words.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error enhancing description:", error);
    return null;
  }
};

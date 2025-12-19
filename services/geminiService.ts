
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateStory = async (theme: string): Promise<{ title: string; content: string }> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Write a creative, immersive short story (approximately 300-500 words) based on the theme: "${theme}". 
  The story should have a distinct title, vivid imagery, and a compelling narrative arc.
  Please provide the output in a JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'The title of the story.',
            },
            content: {
              type: Type.STRING,
              description: 'The full text of the short story.',
            },
          },
          required: ["title", "content"],
        },
        temperature: 0.9,
        topP: 0.95,
      },
    });

    const result = JSON.parse(response.text || '{}');
    if (!result.title || !result.content) {
      throw new Error("Invalid response structure from AI");
    }
    
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate the story. Please try again later.");
  }
};

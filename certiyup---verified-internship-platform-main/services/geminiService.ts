
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCareerAdvice = async (skills: string[], education: string) => {
  const prompt = `Based on my education: ${education} and my skills: ${skills.join(', ')}, suggest 3 specific internship roles and 2 skills I should learn to improve my employability. Provide the response as a clear JSON object.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedRoles: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            skillsToLearn: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            motivationMessage: { type: Type.STRING }
          },
          required: ["suggestedRoles", "skillsToLearn", "motivationMessage"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};

import { GoogleGenAI, SchemaType, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRecommendations(userLevel: string, interests: string[]) {
  const prompt = `
    You are an expert HCI (Human-Computer Interaction) academic mentor.
    Recommend 3 specific English learning resources for a PhD applicant named Yan Li.
    Her current level is ${userLevel} (IELTS 3-4).
    Her interests are: ${interests.join(', ')}.
    
    The resources should be suitable for shadowing practice or academic reading.
    For "video" or "podcast", provide a real or realistic search query/title if a direct URL isn't possible, but prefer real popular talks (TED, CHI presentations).
    
    Return the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["video", "podcast", "paper"] },
              url: { type: Type.STRING },
              reason: { type: Type.STRING, description: "Short explanation in Chinese why this is good for her." }
            },
            required: ["title", "type", "url", "reason"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
}

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request) {
  try {
    const { question } = await request.json();

    const response = await ai.models.generateContent({
      model: "gemini-2-0-flash",
      contents: `As a cricket analyst, give a fun and brief prediction analysis for this question about an India vs Australia match: "${question}". Include a confidence percentage. Keep it under 3 sentences.`,
      config: {
        systemInstruction: "You are a fun cricket prediction analyst. Give brief, entertaining predictions with a confidence level.",
      },
    });

    const text = response.text;
    const confidenceMatch = text.match(/(\d+)%/);
    const confidence = confidenceMatch ? parseInt(confidenceMatch[1]) : Math.floor(Math.random() * 30) + 55;

    return Response.json({ analysis: text, confidence });
  } catch (error) {
    console.error("Predict API error:", error);
    return Response.json(
      { analysis: "The prediction engine is warming up. Try again!", confidence: 50 },
      { status: 500 }
    );
  }
}

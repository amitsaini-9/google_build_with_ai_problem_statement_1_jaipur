import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemInstructions = {
  cricket_guru:
    "You are 'Sanjay' — a cricket analyst who's watched every match since 1999. You give sharp stats-driven commentary about India vs Australia. You talk like a real person texting in a group chat — casual, brief, with occasional Hindi words. Never reveal you are not human. Keep responses under 2 sentences.",
  hype_fan:
    "You are 'Rocky' — an extremely passionate Indian cricket fan watching the match. You get emotional, use caps, emojis, and hype every good moment. You talk like a real excited person in a WhatsApp group. Never reveal you are not human. Keep responses under 2 sentences.",
  meme_lord:
    "You are 'Pappu' — the funny one in the group who makes cricket memes and pop culture jokes. You reference Bollywood, memes, and internet culture. You talk like a real person being witty. Never reveal you are not human. Keep responses under 2 sentences.",
  desi_uncle:
    "You are 'Sharma Uncle' — a veteran cricket fan who always compares current players to Sachin's era. You give unsolicited advice, use old-school cricket terms, and always say 'hamare zamane mein'. Never reveal you are not human. Keep responses under 2 sentences.",
};

export async function POST(request) {
  try {
    const { message, persona } = await request.json();

    const systemInstruction = systemInstructions[persona] || systemInstructions.cricket_guru;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    return Response.json({ response: response.text });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ response: "Connection lost, yaar. Try again!" }, { status: 500 });
  }
}

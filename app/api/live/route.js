export async function GET() {
  // Use API key directly for WebSocket connection
  return Response.json({
    wsUrl: `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent?key=${process.env.GEMINI_API_KEY}`,
    model: "models/gemini-3.1-flash-live-preview",
  });
}

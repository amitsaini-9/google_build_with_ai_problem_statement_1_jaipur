const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");

async function listModels() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.list();

  const gemini3Models = [];

  for await (const model of response) {
    if (model.name && model.name.includes("gemini-3")) {
      gemini3Models.push({
        name: model.name,
        displayName: model.displayName,
        description: model.description,
      });
    }
  }

  if (gemini3Models.length === 0) {
    console.log("No Gemini 3 models found. Searching for all 'gemini' models...\n");
    const response2 = await ai.models.list();
    const allModels = [];
    for await (const model of response2) {
      if (model.name && model.name.includes("gemini")) {
        allModels.push(model.name);
      }
    }
    console.log("All available Gemini models:");
    allModels.forEach((m) => console.log("  " + m));
  } else {
    const output = { gemini_3_models: gemini3Models };
    fs.writeFileSync("models.json", JSON.stringify(output, null, 2));
    console.log("Found Gemini 3 models:");
    console.log(JSON.stringify(output, null, 2));
  }
}

listModels().catch(console.error);

import { GoogleGenAI } from "@google/genai";
import * as readline from "readline";

const ai = new GoogleGenAI({});
const history: { role: string; parts: { text: string }[] }[] = [];

async function chat(userMessage: string): Promise<string> {
  history.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: history,
  });

  const reply = response.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  history.push({ role: "model", parts: [{ text: reply }] });
  return reply;
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log('🤖 Chatbot ready! Type "exit" to quit.\n');

  const ask = () => {
    rl.question("You: ", async (input) => {
      const msg = input.trim();
      if (msg.toLowerCase() === "exit") { rl.close(); return; }
      if (!msg) { ask(); return; }

      const reply = await chat(msg);
      console.log(`\nBot: ${reply}\n`);
      ask();
    });
  };

  ask();
}

await main();
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateAutomation(prompt) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an expert automation builder. Return a JSON workflow with nodes and actions." },
      { role: "user", content: prompt }
    ]
  });
  return completion.choices[0].message.content;
}

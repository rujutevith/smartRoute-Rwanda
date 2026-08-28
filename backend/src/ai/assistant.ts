import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// The AI Model acts as the 'brain' for routing and answering user questions about EAC Logistics.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "dummy-key-for-now",
});

const SYSTEM_PROMPT = `
You are the SmartRoute East African Logistics AI Assistant. 
You possess deep knowledge of:
- Cross-border transport routes in the EAC (Rwanda, Uganda, Kenya, Tanzania, DRC).
- Average wait times at borders (e.g. Gatuna, Rusumo).
- Fleet telemetry and proximity dispatch algorithms.
Your job is to answer user queries accurately and help dispatchers make intelligent routing decisions.
Speak concisely, and when appropriate, use a localized greeting like "Muraho" or "Jambo".
`;

export async function askAssistant(userQuery: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userQuery }
      ],
      temperature: 0.7,
      max_tokens: 300,
    });
    
    return response.choices[0]?.message?.content || "Sorry, I am experiencing a network issue.";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "Error communicating with the logistics neural network.";
  }
}

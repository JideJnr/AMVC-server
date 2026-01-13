import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // store in .env
});

export async function callMCP(prompt: string): Promise<string> {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", 
      messages: [
        {
          role: "system",
          content: "You are an AMVC Controller that converts Figma nodes to Ionic React + Tailwind JSX code."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0, 
      max_tokens: 500
    });

    const aiOutput = response.choices?.[0]?.message?.content;

    if (!aiOutput) throw new Error("AI returned empty output");

    return aiOutput.trim();
  } catch (err: any) {
    console.error("MCP Error:", err.message);
    throw new Error("Failed to generate code from MCP");
  }
}

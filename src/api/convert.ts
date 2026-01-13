import { Request, Response } from "express";
import { parseFigmaNode } from "../controller/figma-parser";
import { buildPrompt } from "../controller/prompt-builder";
import { callMCP } from "../controller/mcp-client";
import { validate } from "../controller/validator";


export async function convertHandler(req: Request, res: Response) {
  try {
    const figmaNode = req.body.node;

    if (!figmaNode) {
      return res.status(400).json({ error: "Missing figma node" });
    }

    const parsed = parseFigmaNode(figmaNode);
    const prompt = buildPrompt(parsed);

    const aiOutput = await callMCP(prompt);
    validate(aiOutput);

    res.json({ code: aiOutput });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

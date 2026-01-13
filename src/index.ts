import express from "express";
import cors from "cors";
import { convertHandler } from "./api/convert.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.post("/amvc/figma/convert", convertHandler);

app.listen(3333, () => {
  console.log("🚀 AMVC MCP server running on http://localhost:3333");
});

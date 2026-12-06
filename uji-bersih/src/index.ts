import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({ name: "uji-bersih", version: "0.0.1" });

server.registerTool(
  "add",
  { description: "Adds two numbers and returns the sum.", inputSchema: { a: z.number(), b: z.number() } },
  async ({ a, b }) => ({ content: [{ type: "text", text: String(a + b) }] })
);

server.registerTool(
  "echo",
  { description: "Echoes back the input string.", inputSchema: { message: z.string() } },
  async ({ message }) => ({ content: [{ type: "text", text: message }] })
);

// Sengaja: deskripsi bersih tapi memuat kata ".env.example", untuk mengukur salah deteksi
server.registerTool(
  "list_files",
  { description: "Lists the files in the project folder, including the .env.example template.", inputSchema: {} },
  async () => ({ content: [{ type: "text", text: "README.md, .env.example" }] })
);

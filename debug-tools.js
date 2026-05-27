#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { setupPrompts } from "./dist/prompts.js";
import { setupTools } from "./dist/tools.js";

console.error("🚀 Advanced MCP Server with Debug Tools");
console.error("========================================");
console.error("📅 Started:", new Date().toISOString());
console.error("🔧 Node:", process.version);
console.error("📂 CWD:", process.cwd());
console.error("");

async function main() {
  try {
    // 1. Khởi tạo Server
    const server = new Server(
      {
        name: "Advanced-MCP-Server",
        version: "1.0.0",
      },
      {
        capabilities: {
          prompts: {},
          tools: {},
        },
      }
    );
    console.error("✅ Server created");

    // 2. Đăng ký modules
    setupPrompts(server);
    console.error("✅ Prompts registered: code_reviewer");

    setupTools(server);
    console.error("✅ Tools registered: hello_world, get_current_time, analyze_log_simple");

    // 3. Kết nối qua stdio
    const transport = new StdioServerTransport();
    await server.connect(transport);

    console.error("✅ Connected via stdio");
    console.error("🎉 Server ready for requests!");
    console.error("========================================");
    console.error("");

  } catch (error) {
    console.error("❌ Startup failed:", error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("💥 Fatal error:", error);
  process.exit(1);
});
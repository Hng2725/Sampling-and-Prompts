import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// Import các module chức năng (Lưu ý: đuôi .js là bắt buộc theo chuẩn ESM của TypeScript Node.js)
import { setupPrompts } from "./prompts.js";
import { setupTools } from "./tools.js";

// 1. Khởi tạo Server và khai báo Capabilities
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

// 2. Đăng ký các module vào Server
setupPrompts(server);
setupTools(server);

// 3. Khởi động Server qua luồng Stdio
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Advanced MCP Server (Modular) đã chạy!");
}

main().catch(console.error);
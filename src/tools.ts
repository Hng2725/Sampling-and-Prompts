import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

export function setupTools(server: Server) {
  // 2.1: Tạo Tools
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        {
          name: "hello_world",
          description: "Tool đơn giản để test - Trả về lời chào",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Tên của bạn" },
            },
            required: [],
          },
        },
        {
          name: "get_current_time",
          description: "Lấy thời gian hiện tại",
          inputSchema: {
            type: "object",
            properties: {},
            required: [],
          },
        },
        {
          name: "analyze_log_simple",
          description: "Phân tích log đơn giản (không dùng AI sampling)",
          inputSchema: {
            type: "object",
            properties: {
              raw_log: { type: "string", description: "Chuỗi log cần phân tích" },
            },
            required: ["raw_log"],
          },
        },
      ],
    };
  });

  // 2.2: Xử lý Tools
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    console.error(`🔧 Tool called: ${request.params.name}`);
    console.error("📋 Arguments:", JSON.stringify(request.params.arguments));

    try {
      switch (request.params.name) {
        case "hello_world": {
          const name = request.params.arguments?.name || "bạn";
          return {
            content: [
              {
                type: "text",
                text: `Xin chào ${name}! Đây là phản hồi từ Advanced MCP Server.`,
              },
            ],
          };
        }

        case "get_current_time": {
          const now = new Date();
          return {
            content: [
              {
                type: "text",
                text: `Thời gian hiện tại: ${now.toLocaleString('vi-VN')}\nTimestamp: ${now.getTime()}`,
              },
            ],
          };
        }

        case "analyze_log_simple": {
          const rawLog = request.params.arguments?.raw_log as string;

          if (!rawLog) {
            return {
              content: [
                {
                  type: "text",
                  text: "❌ Lỗi: Thiếu tham số raw_log",
                },
              ],
              isError: true,
            };
          }

          // Phân tích đơn giản không dùng AI sampling
          const logLines = rawLog.split('\n').length;
          const errorCount = (rawLog.match(/error|fail|exception|crash/i) || []).length;
          const warningCount = (rawLog.match(/warning|warn/i) || []).length;

          return {
            content: [
              {
                type: "text",
                text: `📊 Phân tích log đơn giản:\n` +
                      `- Tổng số dòng: ${logLines}\n` +
                      `- Số lỗi: ${errorCount}\n` +
                      `- Số cảnh báo: ${warningCount}\n\n` +
                      `📝 Đoạn log mẫu:\n${rawLog.substring(0, 200)}...`,
              },
            ],
          };
        }

        default:
          throw new Error(`Tool không tồn tại: ${request.params.name}`);
      }
    } catch (error) {
      console.error("❌ Tool execution error:", error);
      return {
        content: [
          {
            type: "text",
            text: `Lỗi khi thực thi tool: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  });
}
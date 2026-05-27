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
        {
          name: "ai_analyze_log",
          description: "🚀 PHƯƠNG ÁN AI - Phân tích log bằng AI sampling (Server gọi ngược Client)",
          inputSchema: {
            type: "object",
            properties: {
              raw_log: { type: "string", description: "Chuỗi log cần phân tích bằng AI" },
              focus: { type: "string", description: "Trọng tâm phân tích (error/warning/performance/all)" },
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

        case "ai_analyze_log": {
          const rawLog = request.params.arguments?.raw_log as string;
          const focus = request.params.arguments?.focus || "all";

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

          console.error("🤖 ĐANG SỬ DỤNG AI SAMPLING - Gọi ngược lên Client...");

          try {
            // 🚀 AI SAMPLING: Server gọi ngược lên Client để AI xử lý
            const aiResponse = await server.createMessage({
              messages: [
                {
                  role: "user",
                  content: {
                    type: "text",
                    text: `Bạn là chuyên gia phân tích log hệ thống. Hãy phân tích đoạn log sau và tập trung vào: ${focus}\n\nĐoạn log:\n${rawLog}\n\nYêu cầu:\n1. Xác định nguyên nhân gốc rễ (root cause)\n2. Đề xuất giải pháp\n3. Mức độ nghiêm trọng (low/medium/high/critical)\n\nTrả lời ngắn gọn, súc tích.`,
                  },
                },
              ],
              systemPrompt: "Bạn là chuyên gia phân tích log hệ thống với 10 năm kinh nghiệm. Phân tích chính xác, ngắn gọn.",
              maxTokens: 300,
              includeContext: "none",
            });

            const analysisResult =
              aiResponse.content.type === "text" ? aiResponse.content.text : "Không thể phân tích";

            return {
              content: [
                {
                  type: "text",
                  text: `🤖 **PHÂN TÍCH LOG BẰNG AI**\n\n${analysisResult}\n\n---\n✅ Đã xử lý bằng AI Sampling (Server → Client → AI)`,
                },
              ],
            };
          } catch (samplingError) {
            console.error("❌ AI Sampling failed:", samplingError);

            // 🔄 FALLBACK: Nếu sampling lỗi, dùng phương án phân tích đơn giản
            const logLines = rawLog.split('\n').length;
            const errorCount = (rawLog.match(/error|fail|exception|crash/i) || []).length;
            const warningCount = (rawLog.match(/warning|warn/i) || []).length;

            return {
              content: [
                {
                  type: "text",
                  text: `⚠️ **AI SAMPLING GẶP LỖI, ĐÃ CHUYỂN SANG PHƯƠNG ÁN DỰ PHÒNG**\n\n` +
                        `❌ Lỗi sampling: ${samplingError instanceof Error ? samplingError.message : String(samplingError)}\n\n` +
                        `📊 Phân tích dự phòng:\n` +
                        `- Tổng số dòng: ${logLines}\n` +
                        `- Số lỗi: ${errorCount}\n` +
                        `- Số cảnh báo: ${warningCount}\n\n` +
                        `💡 Gợi ý: Kiểm tra xem Client có hỗ trợ AI Sampling chưa.`,
                },
              ],
              isError: false, // Không đánh dấu là error vì vẫn có fallback
            };
          }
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
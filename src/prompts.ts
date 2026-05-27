import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Export một hàm setup nhận vào đối tượng server
export function setupPrompts(server: Server) {
  // 1.1: Định nghĩa Argument Schemas
  server.setRequestHandler(ListPromptsRequestSchema, async () => {
    return {
      prompts: [
        {
          name: "code_reviewer",
          description: "Yêu cầu AI đóng vai trò là một Senior Dev để review code",
          arguments: [
            {
              name: "code_snippet",
              description: "Đoạn mã nguồn cần kiểm tra",
              required: true,
            },
            {
              name: "focus",
              description: "Trọng tâm review (ví dụ: security, performance)",
              required: false,
            }
          ],
        },
      ],
    };
  });

  // 1.2: Message Generation
  server.setRequestHandler(GetPromptRequestSchema, async (request) => {
    if (request.params.name === "code_reviewer") {
      const code = request.params.arguments?.code_snippet;
      const focus = request.params.arguments?.focus || "best practices";

      return {
        description: "Kịch bản review code chuyên sâu",
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Bạn là một Kiến trúc sư phần mềm 10 năm kinh nghiệm. \nHãy review đoạn code sau. \nĐặc biệt tập trung vào vấn đề: ${focus}.\nĐoạn code:\n\`\`\`\n${code}\n\`\`\``,
            },
          },
        ],
      };
    }
    throw new Error("Không tìm thấy Prompt này");
  });
}
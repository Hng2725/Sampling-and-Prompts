# Advanced MCP Server

MCP Server với 3 tools và 1 prompt cho Claude Desktop.

## 🚀 Quick Start

```bash
npm install
npm run build
```

## ⚙️ Claude Desktop Config

```json
{
  "mcpServers": {
    "advanced_server": {
      "command": "node",
      "args": ["C:/Users/.../SamplingPrompts/dist/server.js"]
    }
  }
}
```

## 🛠️ Tools

| Tool | Mô tả | Parameters |
|------|--------|------------|
| `hello_world` | Test kết nối | `name` (optional) |
| `get_current_time` | Lấy thời gian | Không có |
| `analyze_log_simple` | Phân tích log, đếm lỗi | `raw_log` (bắt buộc) |
| `analyze_log_sampling` | Phân tích log, đếm lỗi, phần trọng tâm | `raw_log` (bắt buộc), `forcus` (ko bắt buộc) |

## 🎭 Prompts

| Prompt | Mô tả | Parameters |
|--------|--------|------------|
| `code_reviewer` | Review code chuyên nghiệp | `code_snippet` (bắt buộc), `focus` (tùy chọn) |

## 📁 Cấu trúc

```
src/              # TypeScript source
dist/             # JavaScript build output
debug-tools.js    # Debug server (optional)
```

## ⚠️ Lưu ý

- Sau khi sửa code trong `src/`, phải chạy `npm run build`
- MCP Inspector: `npx @modelcontextprotocol/inspector node dist/server.js`

## 🔒 AI Sampling

Tool `ai_analyze_log` có AI Sampling nhưng **Claude Desktop không hỗ trợ** do security restriction. Sampling chỉ work với MCP Inspector hoặc các platform khác (Cline, Continue.dev).
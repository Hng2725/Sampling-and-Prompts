# Advanced MCP Server

MCP Server với tools và prompts cho Claude Desktop.

## 🚀 Quick Start

```bash
# Install
npm install

# Build TypeScript → JavaScript
npm run build

# Development mode (live reload)
npm run dev
```

## ⚙️ Cấu hình Claude Desktop

Thêm vào `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "advanced_server": {
      "command": "node",
      "args": ["C:/Users/TraningProject/Week5/SamplingPrompts/dist/server.js"]
    }
  }
}
```

**Lưu ý:** Có thể dùng `debug-tools.js` thay vì `dist/server.js` nếu muốn log chi tiết hơn.

Sau đó restart Claude Desktop và gõ `/` để sử dụng. (chưa đc)


## 🎭 Prompts

| Prompt | Mô tả | Parameters |
|--------|--------|------------|
| `code_reviewer` | Review code chuyên nghiệp | `code_snippet` (bắt buộc), `focus` (tùy chọn) |

## 📁 Cấu trúc

```
src/              # TypeScript source
dist/             # JavaScript build output
package.json      # Dependencies & scripts
tsconfig.json     # TypeScript config
```

## ⚠️ Quan trọng

- Sau khi sửa code trong `src/`, phải chạy `npm run build` để update `dist/`
- MCP Inspector: `npx @modelcontextprotocol/inspector node dist/server.js`
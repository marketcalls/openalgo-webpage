// How each AI app adds the OpenAlgo Assist. Taken from each product's own docs on 2026-12-26 (address in
// `source`). The words of the steps are in the dictionaries as asst.<id>.s1, s2, ...; the labels of buttons and menus
// stay in English there, because the apps show them in English.
export const MCP_URL = "https://mcp.openalgo.in/mcp"
// Not "openalgo": that is the name OpenAlgo's own guide gives to the MCP server that trades.
const ID = "openalgo-assist"

const json = (value) => JSON.stringify(value, null, 2)
const base64 = (text) => (typeof btoa === "function" ? btoa(text) : Buffer.from(text).toString("base64"))

export const CLIENTS = [
  {
    id: "chatgpt", name: "ChatGPT", icon: "chatgpt", steps: 4, note: true,
    link: { href: "https://chatgpt.com/plugins", key: "asst.openPage" },
    source: "https://developers.openai.com/plugins/deploy/connect-chatgpt",
  },
  {
    id: "claude", name: "Claude (Web & Desktop)", icon: "claude", tile: "clay", steps: 4, note: true,
    link: { href: "https://claude.ai/customize/connectors", key: "asst.openPage" },
    source: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
  },
  {
    id: "claudecode", name: "Claude Code", icon: "claude", tile: "clay", steps: 2,
    code: [{ label: "asst.terminal", text: `claude mcp add --transport http ${ID} ${MCP_URL}` }],
    source: "https://code.claude.com/docs/en/mcp",
  },
  {
    id: "perplexity", name: "Perplexity", icon: "perplexity", steps: 4, note: true,
    source: "https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors",
  },
  {
    id: "antigravity", name: "Antigravity CLI", icon: "antigravity", steps: 1,
    code: [
      { label: "asst.terminal", text: `agy mcp add --type http ${ID} ${MCP_URL}` },
      { label: "asst.orFile", file: "~/.gemini/config/mcp_config.json", text: json({ mcpServers: { [ID]: { serverUrl: MCP_URL } } }) },
    ],
    source: "https://antigravity.google/docs/mcp",
  },
  {
    id: "cursor", name: "Cursor", icon: "cursor", steps: 1,
    link: {
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=${ID}&config=${encodeURIComponent(base64(JSON.stringify({ url: MCP_URL })))}`,
      key: "asst.addTo",
    },
    code: [{ label: "asst.orFile", file: "~/.cursor/mcp.json", text: json({ mcpServers: { [ID]: { url: MCP_URL } } }) }],
    source: "https://cursor.com/docs/context/mcp",
  },
  {
    id: "codex", name: "Codex", icon: "codex", tile: "white", steps: 2,
    code: [
      { label: "asst.terminal", text: `codex mcp add ${ID} --url ${MCP_URL}` },
      { label: "asst.orFile", file: "~/.codex/config.toml", text: `[mcp_servers.${ID}]\nurl = "${MCP_URL}"` },
    ],
    source: "https://learn.chatgpt.com/docs/extend/mcp.md",
  },
  {
    id: "vscode", name: "VS Code", icon: "vscode", steps: 3,
    link: {
      href: `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: ID, type: "http", url: MCP_URL }))}`,
      key: "asst.addTo",
    },
    code: [{
      label: "asst.orFile", file: "~/.copilot/mcp-config.json",
      text: json({ mcpServers: { [ID]: { type: "http", url: MCP_URL, tools: ["*"] } } }),
    }],
    source: "https://code.visualstudio.com/docs/copilot/customization/mcp-servers",
  },
  {
    id: "windsurf", name: "Windsurf", icon: "windsurf", tile: "white", steps: 1, note: true,
    code: [
      { label: "asst.terminal", text: `devin mcp add ${ID} ${MCP_URL} -s user` },
      {
        label: "asst.orFile", file: "~/.config/devin/mcp_config.json",
        text: json({ mcpServers: { [ID]: { url: MCP_URL, transport: "http" } } }),
      },
    ],
    source: "https://docs.devin.ai/desktop/cascade/mcp",
  },
  {
    id: "zed", name: "Zed", icon: "zed", steps: 2,
    code: [{ label: "asst.orFile", file: "settings.json", text: json({ context_servers: { [ID]: { url: MCP_URL } } }) }],
    source: "https://zed.dev/docs/ai/mcp",
  },
  {
    id: "agent", name: "OpenAlgo Agent", icon: "/assets/images/logo-mark.png", steps: 3, note: true,
    source: "https://docs.openalgo.in/new-features/agent/connectors",
  },
  {
    id: "other", icon: "mcp", steps: 3,
    code: [
      { label: "asst.address", text: MCP_URL },
      { label: "Gemini CLI", text: `gemini mcp add --transport http ${ID} ${MCP_URL}` },
      { label: "OpenCode", text: `opencode mcp add ${ID} --url ${MCP_URL}` },
    ],
    source: "https://modelcontextprotocol.io",
  },
]

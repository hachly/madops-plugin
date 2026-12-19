# Connecting an AI to madOps

The madOps address is `https://mcp.madops.ai`. If the person runs madOps themselves, or their agency gave them its own app address, use that address followed by `/mcp` instead (for example `https://app.youragency.example/mcp`).

Signing in always happens in their browser, on madOps's own page: they sign in, choose which business (Sub-account) the AI may work in, whether it may change things or only read and draft, and how much it may spend. They can end the connection at any time. Never ask for a password, a key or a code in the chat.

Give the steps for the app they are using, in plain words. When an app is not listed, it needs a "remote MCP server" (some apps say "custom connector") with the address above and sign-in by OAuth: point them to where that app adds one.

## Apps people chat in

- **Claude (web, desktop and mobile), every plan:** the madOps plugin brings the skills and the connection together. In Claude, open Plugins in the sidebar, choose Add, then Add marketplace, and enter `hachly/madops-plugin`; add madOps, then on its page connect madOps and sign in. The skills need "Code execution and file creation" on in Settings, Capabilities. For the connection alone: open Customize, then Connectors, choose Add, then Add custom connector, paste the address, choose Continue and Add, then Connect and sign in. On a Team or Enterprise plan an Owner adds it once in Organization settings, Connectors, and each person connects it. Once added, it works in the desktop and mobile apps too.
- **ChatGPT, on the web:** open Plugins in the sidebar, choose the plus button, then Add custom MCP server. Name it madOps, paste the address as the Server URL, choose OAuth, confirm with "I understand and want to continue", and choose Create as a plugin. Then open your personal plugins, open madOps, install it with the plus button and sign in. In a chat (choose Work if ChatGPT offers Chat and Work), type @ and pick madOps. ChatGPT asks before each change madOps would make.
- **Gemini, on the web:** at gemini.google.com, open Settings, then Connected Apps, and under Custom apps choose Add a custom app. Paste the address, choose Next and sign in. In a chat, type @ and pick madOps; it then works in the Gemini mobile app too. Gemini allows this for personal Google accounts in the US, in English, with Gemini Apps history on.
- **Grok:** go to grok.com/connectors, choose New Connector, then Custom, paste the address and sign in.

## Apps that run on their computer

Here you can usually add the connection yourself. Say what the line does, ask once, and run it only after they say yes. Then they finish signing in as the step says, and start a new session if madOps's tools do not appear.

- **Claude Code:** `claude mcp add --transport http madops https://mcp.madops.ai` (the madOps plugin for Claude Code adds it for them). Then, in Claude Code, type `/mcp`, choose madops and sign in.
- **Codex:** `codex mcp add madops --url https://mcp.madops.ai`, then `codex mcp login madops`, which opens the sign-in in their browser.
- **Gemini CLI:** `gemini mcp add --transport http madops https://mcp.madops.ai`. Then, in Gemini CLI, type `/mcp auth madops` and sign in.
- **OpenCode:** `opencode mcp add madops --url https://mcp.madops.ai --global`, then `opencode mcp auth madops`.
- **Cursor:** add this to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project), merging it with what is there; Cursor opens the sign-in when it connects:
  `{ "mcpServers": { "madops": { "url": "https://mcp.madops.ai" } } }`
- **VS Code (GitHub Copilot):** open the Command Palette, run "MCP: Add Server", choose HTTP, paste the address and give it the name madops, then accept the sign-in VS Code shows.

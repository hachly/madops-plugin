# madOps™ for your AI

Grow a local business or run a marketing agency with the AI you already use and [madOps](https://madops.ai).

Tell your AI about your business. It asks the right questions, suggests what will bring in more customers, and sets it up for you in madOps: booking pages, reminders, missed-call text back, follow-ups, review requests, a website, funnels and quizzes, Facebook and Google ads, and an AI receptionist. Ask it anything about how madOps works, too. Nothing goes live, reaches your customers or costs money without your yes.

## Add madOps to your AI

Pick the app you use. Either way, the first time you sign in to madOps, choose which business your AI may work in, whether it may change things or only read, and how much it may spend. You can disconnect at any time.

| You use | Do this |
| --- | --- |
| **Claude** (web, desktop, mobile) | In Claude, open **Plugins**, choose **Add**, then **Add marketplace**, and enter `hachly/madops-plugin`. Add **madOps**, then connect it on its page and sign in. Turn on **Code execution and file creation** in Settings, Capabilities, so the skills can run. |
| **ChatGPT** | On chatgpt.com, open **Plugins**, choose **+**, then **Add custom MCP server**. Name it madOps, paste `https://mcp.madops.ai`, choose **OAuth**, then **Create as a plugin**. Install it from your plugins and sign in. In a chat, type **@** and pick madOps. |
| **Gemini** | On gemini.google.com, open **Settings**, then **Connected Apps**, and under **Custom apps** choose **Add a custom app**. Paste `https://mcp.madops.ai`, choose **Next** and sign in. In a chat, type **@** and pick madOps. |
| **Claude Code, Codex, Cursor and other coding agents** | Run `npx skills add hachly/madops-plugin -g` and choose your agents. The first time you ask about madOps, your AI offers to connect it; say yes and sign in. In Claude Code you can instead run `/plugin marketplace add hachly/madops-plugin`, then `/plugin install madops@madops`. |

If you run madOps yourself, or your agency gave you its own app address, use that address followed by `/mcp` instead of `https://mcp.madops.ai`.

## What you get

| Skill | Ask, for example | What it does |
| --- | --- | --- |
| `madops` | "Can my staff refund a payment?" "How do reminders work?" | Answers any question about how madOps works, who may do what and what waits for your OK, and connects your AI to madOps the first time. |
| `local-business-onboarding` | "Help me grow my business with madOps." | Learns your business, proposes a growth plan and builds it with you. |
| `agency-onboarding` | "Set up my agency." "Add a new client." | Your brand and domain on the app, the plans you sell, a ready-made setup for your niche, your clients, and finding new ones. |
| `websites-and-funnels` | "Build me a website." "Make a quiz for my offer." | Websites, landing pages, funnels, quizzes and surveys that turn visitors into bookings. |
| `facebook-and-google-ads` | "Get me more leads from Facebook." | Facebook, Instagram and Google ads, with every lead in your CRM and followed up in minutes. |
| `ai-receptionist` | "Stop missing calls." | An AI that answers calls, texts and chat, books appointments and hands over to your team. |

Your AI shows you what it will do first, and madOps itself asks a person before anything is sent, published or paid for when your settings say so.

## Remove it

- **Claude:** remove madOps under **Plugins**, and its connection under **Customize**, **Connectors**.
- **ChatGPT:** remove madOps under **Plugins**, and disconnect it in **Settings**, **Plugins**.
- **Gemini:** remove madOps in **Settings**, **Connected Apps**.
- **Coding agents:** run `npx skills remove -g madops local-business-onboarding agency-onboarding websites-and-funnels facebook-and-google-ads ai-receptionist`. In Claude Code, `/plugin uninstall madops@madops`.
- **madOps:** you can also end any AI's connection from madOps itself.

## Calls and recordings

An AI receptionist can answer and place phone calls, and calls can be recorded or transcribed. Each business sets the notice its AI agent opens calls with (that callers are talking to an AI) and its recording notice. Whether callers must be told, and how, depends on where the business and its callers are; the business is responsible for it, and your AI asks the owner to confirm this before turning on calls, recording or transcripts.

No madOps account yet? Start at [madops.ai](https://madops.ai).

## License

MIT

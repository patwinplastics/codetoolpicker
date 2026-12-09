// Pricing verified 2026-10-19 on official pages; Antigravity, Codex and Cursor re-checked 2026-10-20; Cursor, Claude, Antigravity re-checked and Gemini CLI added 2026-10-22 (cursor.com/pricing, cursor.com/docs/models-and-pricing, geminicli.com/docs quota page, developers.google.com Code Assist deprecation, cloud.google.com/products/gemini/pricing, ai.google.dev/gemini-api/docs/pricing) (antigravity.google/pricing + docs/plans + docs/models, gemini.google/subscriptions, developers.openai.com/codex/pricing, docs.x.ai/x-subscription/pricing, docs.github.com Copilot plans, claude.com/pricing, devin.ai/pricing, bolt.new/pricing, lovable.dev/pricing). Full recheck of all 9 tools and every plan 2026-11-26 on the same official pages plus docs.devin.ai/admin/billing/self-serve, devin.ai/blog/devin-teams-plan, docs.devin.ai/desktop/models, cursor.com/docs/models-and-pricing, support.claude.com Team plan article, help.openai.com Business sign-up, developers.google.com Code Assist deprecation.
// Note: Windsurf was renamed Devin Desktop by Cognition on 2026-06-02; windsurf.com now redirects to devin.ai. id stays "windsurf" for quiz/anchor stability.
window.TOOL_DATA = [
  {
    id: "cursor",
    name: "Cursor",
    category: "ai-ide",
    tagline: "AI-first IDE with agents, cloud agents, and multi-model chat",
    bestFor: "Daily coding in a full IDE with agents and cloud work",
    website: "https://cursor.com",
    pricingUrl: "https://cursor.com/pricing",
    startingPaid: 8,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "Limited usage" },
      { name: "Plus", price: 8, note: "Grok models only (Grok 4.7/4.6/4.5 + Composer 2.5 at fixed settings); $80/yr" },
      { name: "Premium", price: 30, note: "4x Plus; Claude/GPT etc. billed separately at API list price; $300/yr" },
      { name: "Super", price: 100, note: "15x Plus; $1000/yr" },
      { name: "Ultra", price: 200, note: "50x Plus; $2000/yr" },
      { name: "Teams", price: 30, note: "From $30/seat (Premium/Super/Ultra seats); third-party models add a $0.25/M-token Cursor Token Rate" }
    ],
    strengths: ["Full IDE", "Cloud agents", "Strong agent workflows", "Multi-model (Premium+)"],
    limits: ["Third-party models (Claude, GPT, etc.) are not in included usage: billed at API list price from first use (Premium+ only; not on Plus)", "Usage pool shared with Grok, refreshes weekly", "Teams and Enterprise pay a $0.25 per million token Cursor Token Rate on top of API price for most third-party models (individual plans don't)", "Legacy Cursor Pro/Pro+ plans continue for existing subscribers; switching optional"],
    formFactor: "Desktop IDE",
    models: "Grok + Composer included; Claude/GPT/Gemini on Premium+ billed separately at API list price",
    affiliate: false,
    sponsorFit: "high"
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    category: "ai-ide",
    tagline: "AI pair programmer inside VS Code, JetBrains, and GitHub",
    bestFor: "GitHub-centric teams who want completions plus chat and agents",
    website: "https://github.com/features/copilot",
    pricingUrl: "https://docs.github.com/en/copilot/get-started/plans",
    startingPaid: 10,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "Limited AI credits, auto model only" },
      { name: "Pro", price: 10, note: "1,500 AI credits / mo" },
      { name: "Pro+", price: 39, note: "7,000 AI credits / mo" },
      { name: "Max", price: 100, note: "20,000 AI credits / mo" },
      { name: "Business", price: 19, note: "Per seat, 1,900 credits" },
      { name: "Enterprise", price: 39, note: "Per seat, 3,900 credits" }
    ],
    strengths: ["Deep GitHub integration", "Works in many IDEs", "Team admin controls", "Usage-based credits"],
    limits: ["Credits run out on heavy agent use", "Less of a standalone agent IDE than Cursor/Devin Desktop"],
    formFactor: "IDE extension + GitHub",
    models: "Selection of models, including MAI Code 2 and Code 2 Flash (Nov 17, 2026) on Pro; premium models such as Opus 5.5 and GPT-6.2 on Pro+ and up",
    affiliate: false,
    sponsorFit: "high"
  },
  {
    id: "claude-code",
    name: "Claude Code",
    category: "agent",
    tagline: "Anthropic's terminal and IDE coding agent",
    bestFor: "Terminal-native agentic coding on Claude models",
    website: "https://claude.com/product/claude-code",
    pricingUrl: "https://claude.com/pricing?mode=code",
    startingPaid: 20,
    freeTier: false,
    plans: [
      { name: "Pro", price: 20, note: "Claude Code included; $17/mo billed annually" },
      { name: "Max", price: 100, note: "5x Pro usage; $100/mo in API credits (was Max 5x)" },
      { name: "Ultra", price: 200, note: "10x Pro usage per week, no five-hour limit for verified accounts; $200/mo in API credits (was Max 20x, renamed Oct 30, 2026)" },
      { name: "API", price: null, note: "Pay-as-you-go Console tokens" }
    ],
    strengths: ["Strong reasoning models", "Terminal-first agent", "Shared plan with Claude chat"],
    limits: ["No free Claude Code tier", "Usage shared with Claude chat", "Claude-only models"],
    formFactor: "Terminal / IDE agent",
    models: "Claude Sonnet, Opus, and related Claude models",
    affiliate: false,
    sponsorFit: "high"
  },
  {
    id: "windsurf",
    name: "Devin Desktop (formerly Windsurf)",
    category: "ai-ide",
    tagline: "Cognition's AI IDE (formerly Windsurf) with an Agent Command Center for local and cloud Devin agents",
    bestFor: "Engineers who want a Cursor-class IDE that manages many local and cloud agents",
    website: "https://devin.ai",
    pricingUrl: "https://devin.ai/pricing",
    startingPaid: 20,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "Light agent quota, unlimited Tab and inline edits. SWE-2 Flash Medium on Desktop and CLI." },
      { name: "Pro", price: 20, note: "Increased quotas + frontier models, Devin Cloud access. SWE-2 Flash is Desktop and CLI only." },
      { name: "Max", price: 200, note: "Significantly higher quotas" },
      { name: "Teams", price: 80, note: "Flat $80/mo, added to a shared on-demand credit pool; up to 100 members, no per-seat fee (since Nov 18, 2026)" }
    ],
    strengths: ["Agent Command Center (local + cloud agents)", "Devin Cloud included on paid plans", "Competitive Pro price", "Extra usage at API price"],
    limits: ["Quotas can bite power users", "Renamed from Windsurf in June 2026; some docs and extensions still say Windsurf"],
    formFactor: "Desktop IDE",
    models: "Frontier OpenAI, Claude, Gemini, SpaceXAI + open-source and SWE models, including SWE-2 Flash on Desktop and CLI (not Devin Cloud)",
    affiliate: false,
    sponsorFit: "medium"
  },
  {
    id: "lovable",
    name: "Lovable",
    category: "builder",
    tagline: "Chat-to-app builder for shipping web apps fast",
    bestFor: "Non-engineers and vibe coders who want a working web app from chat",
    website: "https://lovable.dev",
    pricingUrl: "https://lovable.dev/pricing",
    startingPaid: 25,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "5 daily build credits (up to 30/mo) + 20 Cloud credits/mo" },
      { name: "Pro", price: 25, note: "100 monthly credits + daily grants, custom domains; $21/mo billed yearly" },
      { name: "Business", price: 50, note: "100 monthly credits, SSO, team workspace, unlimited users; $42/mo billed yearly" }
    ],
    strengths: ["Fast chat-to-app", "Hosting included", "Great for prototypes", "Affiliate-friendly category"],
    limits: ["Less control than a real IDE", "Credit math on bigger apps", "Web-first"],
    formFactor: "Browser builder",
    models: "Managed builder models",
    affiliate: false,
    affiliateNote: "Impact affiliate application in review (Oct 2026): $100 one-time per first paid subscription. Link goes live in window.LINKS once approved.",
    sponsorFit: "high"
  },
  {
    id: "bolt",
    name: "Bolt.new",
    category: "builder",
    tagline: "In-browser AI app builder on StackBlitz WebContainers",
    bestFor: "Code-visible chat-to-app with real project files in the browser",
    website: "https://bolt.new",
    pricingUrl: "https://bolt.new/pricing",
    startingPaid: 25,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "300K tokens/day, 1M/mo, Bolt branding" },
      { name: "Pro", price: 25, note: "From 10M tokens/mo, custom domain, no branding; $18/mo billed annually" },
      { name: "Teams", price: 30, note: "Per member / mo; $27/mo billed annually" }
    ],
    strengths: ["Real code in browser", "Hosting + DB options", "Token rollover on paid", "Affiliate potential"],
    limits: ["Token limits on free", "Browser sandbox constraints", "Not a full desktop IDE"],
    formFactor: "Browser IDE / builder",
    models: "Managed builder models",
    affiliate: true,
    affiliateNote: "Bolt referral link (Cello): 15% of payments up to $50 per referral; the reader gets 20% off their first subscription",
    sponsorFit: "high"
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    category: "agent",
    tagline: "OpenAI's coding agent in the ChatGPT desktop app, on the web, in the CLI, an IDE extension and iOS",
    bestFor: "ChatGPT users who want a coding agent with cloud tasks and automatic PR reviews",
    website: "https://developers.openai.com/codex",
    pricingUrl: "https://developers.openai.com/codex/pricing",
    startingPaid: 8,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "Limited Codex in the desktop app on GPT-6 Luna, subject to rollout" },
      { name: "Go", price: 8, note: "Lightweight Codex in the desktop app on GPT-6 Luna" },
      { name: "Plus", price: 20, note: "Web, CLI, IDE extension, iOS; cloud tasks, automatic code review, Slack" },
      { name: "Pro", price: 100, note: "Pro at $100, $200 or $500; no five-hour Codex limit right now (weekly limits apply); $100 to $500 a month in API credits" },
      { name: "Business", price: 25, note: "Per user; $20/user/mo billed annually; help pages now say 1 seat can start a new workspace (pricing page still says 2+)" }
    ],
    strengths: ["Free and $8 entry tiers", "Cloud tasks and automatic GitHub code review on Plus", "No five-hour cap on Pro plans (weekly limits apply)", "Works with an API key in the CLI, SDK and IDE extension"],
    limits: ["OpenAI models only on ChatGPT plans", "Usage shared with ChatGPT Work", "GPT-5.5 retired from Codex with ChatGPT sign-in on Oct 14, 2026"],
    formFactor: "Desktop app / CLI / IDE agent",
    models: "GPT-6.2 Sol and GPT-6.2 Astra (Nov 17, 2026), GPT-6.1 Sol, GPT-6 Sol and GPT-6 Luna on Plus and up; Free and Go get GPT-6 Luna",
    affiliate: false,
    sponsorFit: "high"
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    category: "agent",
    tagline: "Google's agent-first coding platform: a desktop agent app, its own IDE, a CLI and editor extensions",
    bestFor: "Developers who want Gemini and Claude models in one $20 plan, across app, IDE and terminal",
    website: "https://antigravity.google",
    pricingUrl: "https://antigravity.google/pricing",
    startingPaid: 19.99,
    freeTier: true,
    plans: [
      { name: "Free", price: 0, note: "Weekly quota, unlimited Tab and Command requests, Gemini 4 Hydrogen (Gemini 3.8 Flash until Nov 30, 2026)" },
      { name: "Google AI Pro", price: 19.99, note: "Quota refreshes every 5 hours up to a weekly limit; Gemini 4 Neon, Carbon and Hydrogen plus Orchestrator; Gemini 4 Argon until Nov 30, 2026; Claude Opus/Sonnet 5.5 (paid, not trial)" },
      { name: "Google AI Ultra 5x", price: 99.99, note: "5x the Pro quota" },
      { name: "Google AI Ultra 20x", price: 199.99, note: "20x the Pro quota, highest weekly limits" },
      { name: "Gemini Enterprise", price: 30, note: "Teams via Google Cloud: Standard/Plus from $30/seat, or pay-as-you-go with $0 seat fee" }
    ],
    strengths: ["Claude Opus and Sonnet 5.5 included in the $19.99 Pro quota", "Free tier with unlimited Tab completions", "Agent app, own IDE, CLI, and extensions for VS Code, JetBrains, Zed and Xcode"],
    limits: ["Quotas aren't published as numbers", "No bring-your-own API key", "Individual plans need a personal Google account; teams go through Google Cloud", "Gemini 4 Argon, Gemini 3.8 Flash, GPT-OSS-120b and Claude 4.6 leave Antigravity on Nov 30, 2026"],
    formFactor: "Agent app + IDE + CLI",
    models: "Gemini 4 Hydrogen on every plan (default on Free); Gemini 4 Neon (default on paid Pro and Ultra) and Gemini 4 Carbon on paid Pro and Ultra; Claude Opus/Sonnet 5.5 on paid Pro and Ultra. Gemini 4 Argon and 3.8 Flash leave Nov 30, 2026",
    affiliate: false,
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    category: "agent",
    tagline: "Google's open-source (Apache 2.0) terminal agent for Gemini models, now for API-key and Code Assist users only",
    bestFor: "Teams with Gemini Code Assist licenses, and developers who want an open-source terminal agent billed per token",
    website: "https://geminicli.com",
    pricingUrl: "https://geminicli.com/docs/resources/quota-and-pricing/",
    startingPaid: null,
    freeTier: false,
    plans: [
      { name: "Gemini API key", price: null, note: "Pay per token at Gemini API prices" },
      { name: "Code Assist Standard", price: 22.8, note: "Per user via Google Cloud (listed hourly: about $22.80/mo, $19/mo on a 12-month commitment); 1,500 requests/user/day" },
      { name: "Code Assist Enterprise", price: 54, note: "Per user (about $54/mo, $45/mo on a 12-month commitment); 2,000 requests/user/day" }
    ],
    strengths: ["Open source under Apache 2.0, still updated weekly", "Pay-per-token with a Gemini API key, good for scripts and CI (headless mode)", "Subagents, hooks, skills, extensions, MCP, checkpointing and sandboxing"],
    limits: ["Since June 18, 2026, Sign in with Google no longer works for free, Google AI Pro or Ultra users (Google moved them to the closed-source Antigravity CLI)", "Google says it isn't optimized for Gemini 4 Argon", "Code Assist Standard and Enterprise are on a separate deprecation schedule Google hasn't published"],
    formFactor: "Terminal agent (open source)",
    models: "Gemini 3 and 2.5 models (Auto routing); not optimized for Gemini 4 Argon",
    affiliate: false,
    sponsorFit: "medium"
  }
];

window.QUIZ = [
  {
    id: "role",
    q: "What are you mainly doing?",
    options: [
      { id: "ship-app", label: "Ship a web app fast from chat", scores: { lovable: 3, bolt: 3, cursor: 0, windsurf: 0, copilot: 0, "claude-code": 0, codex: 0, antigravity: 1, "gemini-cli": 0 } },
      { id: "daily-code", label: "Write and refactor code every day", scores: { cursor: 3, windsurf: 3, copilot: 2, "claude-code": 2, lovable: 0, bolt: 0, codex: 2, antigravity: 2, "gemini-cli": 1 } },
      { id: "agent-heavy", label: "Hand big tasks to an agent", scores: { cursor: 3, "claude-code": 3, windsurf: 2, copilot: 1, lovable: 1, bolt: 1, codex: 3, antigravity: 3, "gemini-cli": 2 } },
      { id: "github-team", label: "Work with a team on GitHub", scores: { copilot: 3, cursor: 2, windsurf: 1, "claude-code": 1, lovable: 0, bolt: 0, codex: 2, antigravity: 1, "gemini-cli": 1 } }
    ]
  },
  {
    id: "budget",
    q: "What's your monthly budget?",
    options: [
      { id: "free", label: "Free or under $15", scores: { copilot: 2, cursor: 2, windsurf: 1, lovable: 1, bolt: 1, "claude-code": 0, codex: 2, antigravity: 2, "gemini-cli": 0 } },
      { id: "mid", label: "About $20 to $40", scores: { cursor: 2, windsurf: 3, copilot: 2, "claude-code": 3, lovable: 2, bolt: 2, codex: 3, antigravity: 3, "gemini-cli": 1 } },
      { id: "power", label: "$100+ for heavy use", scores: { cursor: 3, "claude-code": 3, windsurf: 2, copilot: 2, lovable: 1, bolt: 1, codex: 3, antigravity: 2, "gemini-cli": 1 } }
    ]
  },
  {
    id: "surface",
    q: "Where do you want to work?",
    options: [
      { id: "desktop-ide", label: "Desktop IDE", scores: { cursor: 3, windsurf: 3, copilot: 2, "claude-code": 1, lovable: 0, bolt: 0, codex: 1, antigravity: 2, "gemini-cli": 0 } },
      { id: "terminal", label: "Terminal", scores: { "claude-code": 3, cursor: 1, windsurf: 1, copilot: 1, lovable: 0, bolt: 0, codex: 3, antigravity: 2, "gemini-cli": 3 } },
      { id: "browser", label: "Browser only", scores: { lovable: 3, bolt: 3, cursor: 0, windsurf: 0, copilot: 1, "claude-code": 0, codex: 1, antigravity: 0, "gemini-cli": 0 } },
      { id: "any", label: "Whatever works", scores: { cursor: 2, copilot: 2, windsurf: 2, "claude-code": 1, lovable: 1, bolt: 1, codex: 1, antigravity: 2, "gemini-cli": 0 } }
    ]
  }
];

// ---------------------------------------------------------------------------
// Cost calculator, at-a-glance matrix, plan guides, "skip if" notes.
// Every number re-checked 2026-10-19 on: cursor.com/pricing + docs.x.ai/x-subscription/pricing (Cursor annual + team seats),
// docs.github.com/en/copilot/get-started/plans, claude.com/pricing, devin.ai/pricing, lovable.dev/pricing (yearly toggle), bolt.new/pricing.
// monthly = price per month (per seat if seat:true) on monthly billing. annual = total per year (per seat if seat:true) on annual billing,
// or null when the vendor doesn't publish an annual price. minimum = monthly floor (Devin Teams: max(minimum, monthly * full seats); flex seats are free and are not in the seat count). base = unused flat add-on on top of seats.
// Codex, Google Antigravity and Cursor re-checked 2026-10-20 on developers.openai.com/codex/pricing, antigravity.google/pricing,
// antigravity.google/docs/plans, antigravity.google/docs/models, gemini.google/subscriptions and cursor.com/pricing.
// Full recheck of every plan for all 9 tools 2026-11-26 (see the header comment). Devin Teams is now flat (no seat, no minimum).
window.PRICING_CHECKED = "2026-11-26";
window.PRICING = {
  cursor: {
    start: 2,
    bestBadge: "Best all-round AI IDE",
    plans: [
      { name: "Free", monthly: 0, annual: 0 },
      { name: "Plus", monthly: 8, annual: 80, note: "Grok models only" },
      { name: "Premium", monthly: 30, annual: 300, note: "4x Plus usage; Claude/GPT billed extra at API list price" },
      { name: "Super", monthly: 100, annual: 1000, note: "15x Plus usage" },
      { name: "Ultra", monthly: 200, annual: 2000, note: "50x Plus usage" },
      { name: "Teams (Premium seat)", monthly: 30, annual: null, seat: true, note: "Super/Ultra seats $100/$200; third-party models add a $0.25/M-token Cursor Token Rate" }
    ],
    extraCost: "Claude, GPT and other third-party models are not included in any plan: billed at API list price from prepaid credit, from the first request (Premium and up; not available on Free or Plus). On Teams and Enterprise, most third-party models also carry a Cursor Token Rate of $0.25 per million tokens (input, output and cached).",
    glance: { free: "Yes: limited agent and chat requests", models: "Grok models included; Claude/GPT on Premium+ at extra API cost", agents: "Agent on all plans; cloud agents and Bugbot reviews on Premium+", surface: "Own desktop IDE (VS Code-based)", team: "$30/seat" },
    guide: [
      ["Free", "Try the editor and agent before paying."],
      ["Plus $8", "Only if Grok models are enough for you. Cursor itself recommends Plus for social creators with limited AI usage."],
      ["Premium $30", "Cursor's pick for new AI users. Needed for cloud agents (including Live Apps, which build and host web apps), Bugbot code reviews, and any Claude or GPT use (billed extra)."],
      ["Super $100", "Cursor's pick for daily agent users: 15x Plus usage plus priority access at peak times."],
      ["Ultra $200", "Power users: 50x Plus usage and earliest access to new models."],
      ["Teams $30+/seat", "Centralized billing, SSO, usage analytics, team-wide privacy settings. Third-party models cost API price plus a $0.25 per million token Cursor Token Rate (cheap models like Claude Haiku 5.5 and Gemini Flash are exempt)."]
    ],
    skipIf: "Claude or GPT is your daily model. In Cursor they are billed at API list price on top of a $30+ plan; Copilot and Claude Code include them in the plan price."
  },
  copilot: {
    start: 1,
    bestBadge: "Best value in your current editor",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "2,000 completions/mo, auto model only" },
      { name: "Pro", monthly: 10, annual: null, note: "1,500 AI credits/mo" },
      { name: "Pro+", monthly: 39, annual: null, note: "7,000 AI credits/mo" },
      { name: "Max", monthly: 100, annual: null, note: "20,000 AI credits/mo" },
      { name: "Business", monthly: 19, annual: null, seat: true, note: "1,900 credits per user, pooled" },
      { name: "Enterprise", monthly: 39, annual: null, seat: true, note: "3,900 credits per user, pooled; needs GitHub Enterprise Cloud" }
    ],
    extraCost: "Org usage beyond the pooled credits is $0.01 per AI credit. Completions are unlimited on paid plans.",
    glance: { free: "Yes: 2,000 completions/mo, limited credits, auto model", models: "Claude, GPT, Gemini, Grok and more inside your credits (paid plans)", agents: "Agent mode, cloud agent, code review (limited on Free)", surface: "Extension for VS Code, JetBrains and more, plus GitHub, CLI, app", team: "$19/seat" },
    guide: [
      ["Free", "Light use: 2,000 completions a month and auto model selection only. Free for verified students too."],
      ["Pro $10", "The best value for most individuals: 1,500 AI credits and a choice of models including Claude and GPT. Verified teachers and popular open-source maintainers may get it free."],
      ["Pro+ $39", "Heavy agent users: 7,000 credits and premium models."],
      ["Max $100", "Sustained high-volume use: 20,000 credits and priority access to premium models."],
      ["Business $19/seat", "Organizations that need policy control and centralized management."],
      ["Enterprise $39/seat", "Companies on GitHub Enterprise Cloud that want a bigger credit pool."]
    ],
    skipIf: "You want a standalone agent-first IDE, or you run long agent sessions all day. Credits run out, and heavy users end up on Pro+ ($39) or Max ($100)."
  },
  "claude-code": {
    start: 0,
    bestBadge: "Best terminal coding agent",
    plans: [
      { name: "Pro", monthly: 20, annual: 200, note: "$17/mo billed annually ($200 up front)" },
      { name: "Max", monthly: 100, annual: null, note: "5x Pro usage every 5 hours and every week; $100/mo in API credits; monthly only" },
      { name: "Ultra", monthly: 200, annual: null, note: "10x Pro usage per week, no five-hour limit for verified accounts; $200/mo in API credits; monthly only (was Max 20x)" },
      { name: "Team (standard seat)", monthly: 25, annual: 240, seat: true, note: "$20/seat/mo billed annually; teams of 2 to 150" },
      { name: "Team (premium seat)", monthly: 125, annual: 1200, seat: true, note: "5x standard usage; $100/seat/mo billed annually" }
    ],
    extraCost: "Usage limits apply and are shared with Claude chat. API use is billed per token.",
    glance: { free: "No: Claude Free doesn't include Claude Code", models: "Claude only (Sonnet, Opus, Haiku) inside plan usage", agents: "Agent-first: terminal, IDE extensions, desktop", surface: "Terminal / IDE agent", team: "$25/seat ($20 billed annually)" },
    guide: [
      ["Pro $20", "Start here. Includes Claude Code with usage limits; $17/mo if you pay $200 for the year."],
      ["Max $100", "If you hit Pro limits most days. 5x Pro usage plus priority access at busy times and $100 a month in API credits."],
      ["Ultra $200", "All-day Claude Code users tired of the five-hour wall. 10x Pro usage per week, no five-hour limit once Anthropic verifies your account, and $200 a month in API credits."],
      ["Team $25/seat", "Teams of 2 to 150: standard seats are $25/mo ($20 annual); premium seats with 5x usage are $125 ($100 annual). Team includes up to $500 a month in pooled API credits."],
      ["API (pay per token)", "Automation and CI. Example: Sonnet 5.5 is $2 per million input tokens and $10 per million output tokens."]
    ],
    skipIf: "You want a free tier, a full visual IDE, or GPT/Gemini models. Claude Code is Claude-only and needs a paid plan."
  },
  windsurf: {
    start: 1,
    bestBadge: "Best for running many agents",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "Light agent quota, unlimited Tab. SWE-2 Flash Medium on Desktop/CLI." },
      { name: "Pro", monthly: 20, annual: null, note: "Higher quotas, frontier models, Devin Cloud. SWE-2 Flash is Desktop/CLI only." },
      { name: "Max", monthly: 200, annual: null, note: "Significantly higher quotas" },
      { name: "Teams", monthly: 80, annual: null, note: "Flat $80/mo for the whole team, paid in as shared on-demand credits; up to 100 members; no per-seat fee since Nov 18, 2026" }
    ],
    extraCost: "Extra usage beyond quotas is billed at API pricing. Quotas aren't published as numbers. SWE-2 Flash (Desktop and CLI only, not Cloud) is free until Dec 4, 2026 18:00 UTC, then $0.10 per million input tokens and $0.50 per million output tokens.",
    glance: { free: "Yes: light agent quota, unlimited Tab and inline edits", models: "Frontier OpenAI, Claude, Gemini + SWE-2 (Pro+); SWE-2 Flash on Desktop/CLI (free until Dec 4)", agents: "Local agents; Devin Cloud agents on Pro+", surface: "Own desktop IDE (formerly Windsurf)", team: "$80/mo flat, up to 100 members" },
    guide: [
      ["Free", "Unlimited Tab completions and inline edits with a light agent quota. SWE-2 Flash Medium is on Free (Desktop and CLI, free until Dec 4, 2026 per docs)."],
      ["Pro $20", "Most individuals: higher quotas, frontier models, SWE-2, SWE-2 Flash on Desktop and CLI (not Cloud), and Devin Cloud agents."],
      ["Max $200", "Significantly higher quotas for all-day agent use."],
      ["Teams $80/mo flat", "Up to 100 members sharing one pool of on-demand credits (the $80 goes into the pool each month; top up as needed). No per-seat fee since Nov 18, 2026. Each member gets 2 free concurrent SWE-2 cloud sessions, plus SSO and 3-tier cost controls (checked Nov 26, 2026)."]
    ],
    skipIf: "You need predictable heavy usage on a fixed budget. Quotas aren't published as numbers, and overages bill at API pricing."
  },
  lovable: {
    start: 1,
    bestBadge: "Best for non-coders and groups",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "5 credits/day (up to 30/mo)" },
      { name: "Pro", monthly: 25, annual: 250, note: "100 monthly credits + daily grants; $21/mo billed annually" },
      { name: "Business", monthly: 50, annual: 500, note: "SSO, team workspace; $42/mo billed annually" }
    ],
    extraCost: "Not priced per seat: every plan includes unlimited users sharing one credit balance. On-demand credits cost extra.",
    glance: { free: "Yes: 5 credits/day (up to 30/mo)", models: "Managed by Lovable (you don't pick)", agents: "Chat-to-app builder with hosting", surface: "Browser app builder", team: "$50/mo, unlimited users" },
    guide: [
      ["Free", "Enough to build and test a small app: 5 credits a day, up to 30 a month."],
      ["Pro $25", "Most solo builders: 100 monthly credits plus daily grants, custom domains, no Lovable badge. $21/mo billed annually. Students get up to 50% off."],
      ["Business $50", "Growing teams: SSO, team workspace, role-based access. $42/mo billed annually."]
    ],
    skipIf: "You're a developer who wants full control of the stack, or you need to keep building in an existing repo. Lovable's Git sync always creates a new repo."
  },
  bolt: {
    start: 1,
    bestBadge: "Best code-visible app builder",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "1M tokens/mo, 300K/day, Bolt branding" },
      { name: "Pro", monthly: 25, annual: 216, note: "From 10M tokens/mo, no daily limit; $18/mo billed annually" },
      { name: "Teams", monthly: 30, annual: 324, seat: true, note: "Per member; $27/member/mo billed annually" }
    ],
    extraCost: "Token use grows with project size. Higher-token Pro tiers cost more than the base price.",
    glance: { free: "Yes: 1M tokens/mo, 300K/day, Bolt branding", models: "Newest AI models on Pro (managed by Bolt)", agents: "Chat-to-app builder with real project files", surface: "Browser IDE / app builder", team: "$30/member ($27 annual)" },
    guide: [
      ["Free", "Try it: 1M tokens a month (300K a day). Sites carry Bolt branding."],
      ["Pro $25", "Most solo builders: from 10M tokens, no daily limit, rollover, custom domain. $18/mo billed annually, the cheapest annual app-builder plan here."],
      ["Teams $30/member", "Centralized billing, admin controls, SSO. $27/member billed annually."]
    ],
    skipIf: "Your project will get big (each message syncs more files, so tokens go faster), or several people want to share one budget. Bolt Teams is priced per member."
  },
  codex: {
    start: 2,
    defaultPlan: "Plus",
    bestBadge: "Cheapest way into a coding agent",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "Limited Codex in the desktop app (GPT-6 Luna), subject to rollout" },
      { name: "Go", monthly: 8, annual: null, note: "Lightweight Codex in the desktop app (GPT-6 Luna)" },
      { name: "Plus", monthly: 20, annual: null, note: "All surfaces, cloud tasks, automatic code review, Slack" },
      { name: "Pro $100", monthly: 100, annual: null, note: "No five-hour Codex limit right now (weekly limits apply); full GPT-6 Astra allowance; Work and Codex allowance doubled Oct 29, 2026; $100/mo API credits" },
      { name: "Pro $200", monthly: 200, annual: null, note: "More usage than Pro $100 (OpenAI doesn't publish the multiple); the planned Oct 30 cut is canceled, all Pro 200 accounts get the higher allowance; $200/mo API credits" },
      { name: "Pro $500", monthly: 500, annual: null, note: "Adds Ultrafast mode; Work and Codex allowance doubled Oct 29, 2026; $500/mo API credits" },
      { name: "Business (standard seat)", monthly: 25, annual: 240, seat: true, note: "$20/user/mo billed annually; same Codex usage as Plus; OpenAI help pages now say a new workspace can start with 1 seat (pricing page still says 2+, availability may be limited)" }
    ],
    extraCost: "Usage beyond plan limits is paid with ChatGPT credits (Plus and up). Codex usage is shared with ChatGPT Work. API-key use is billed at API prices.",
    glance: { free: "Yes: Free and Go ($8) in the desktop app, subject to rollout", models: "OpenAI only: GPT-6.2 Sol and Astra, GPT-6.1 Sol, GPT-6 Luna", agents: "Agent-first: local and cloud tasks, automatic PR reviews (Plus+)", surface: "ChatGPT desktop app, web, CLI, IDE extension, iOS", team: "$25/seat ($20 billed annually)" },
    guide: [
      ["Free", "Try Codex on quick tasks in the desktop app. Availability is subject to rollout."],
      ["Go $8", "Light coding help in the desktop app only, on GPT-6 Luna."],
      ["Plus $20", "Most developers: Codex in the CLI, IDE extension, web and iOS, plus cloud tasks and automatic code review."],
      ["Pro $100", "If you hit five-hour limits: Pro plans currently have no five-hour Codex limit, only weekly limits. Its allowance doubled on Oct 29, 2026, so try it before Pro $200."],
      ["Pro $200 / $500", "All-day heavy use. $500 adds Ultrafast mode. Pro plans also include $100 to $500 a month in API credits, which don't add to signed-in Codex usage."],
      ["Business $25/seat", "Teams of 2+: SAML SSO, admin controls, no training on business data by default. $20/seat billed annually."]
    ],
    skipIf: "You want Claude or Gemini models, or a full visual IDE. Codex on ChatGPT plans runs OpenAI models only."
  },
  antigravity: {
    start: 1,
    bestBadge: "Most models in a $20 plan",
    plans: [
      { name: "Free", monthly: 0, annual: 0, note: "Weekly quota, unlimited Tab and Command requests, Gemini 4 Hydrogen" },
      { name: "Google AI Pro", monthly: 19.99, annual: null, note: "Quota refreshes every 5 hours up to a weekly limit; Gemini 4 Neon and Carbon; Claude 5.5 models on paid (not trial) plans" },
      { name: "Google AI Ultra 5x", monthly: 99.99, annual: null, note: "5x the Pro quota, priority access" },
      { name: "Google AI Ultra 20x", monthly: 199.99, annual: null, note: "20x the Pro quota, highest weekly limits" },
      { name: "Gemini Enterprise (Standard/Plus)", monthly: 30, annual: null, seat: true, note: "From $30/seat via Google Cloud; a pay-as-you-go option has a $0 seat fee" }
    ],
    extraCost: "Usage beyond your quota needs purchased AI credits at Gemini Enterprise consumption prices (you choose Never or Always). Paid tiers are Google AI subscriptions, so you can't buy Antigravity on its own.",
    glance: { free: "Yes: weekly quota, unlimited Tab, Gemini 4 Hydrogen", models: "Gemini 4 Neon, Carbon and Hydrogen + Claude Opus/Sonnet 5.5 inside the plan quota (paid Pro+)", agents: "Agent-first: multi-agent app, scheduled tasks, CLI, SDK", surface: "Own agent app + IDE, CLI, extensions for VS Code, JetBrains, Zed, Xcode", team: "From $30/seat via Google Cloud" },
    guide: [
      ["Free", "Try the agent on a weekly quota with Gemini 4 Hydrogen, now the default Free model. Gemini 3.8 Flash, Claude Sonnet/Opus 4.6 and GPT-OSS 120B are on Free until Google removes them on Nov 30, 2026."],
      ["Google AI Pro $19.99", "Most individuals: quota refreshes every five hours up to a weekly limit, with Gemini 4 Neon, Carbon and Hydrogen plus Claude Opus/Sonnet 5.5. Claude 5.5 needs a paid plan, not the free trial; Neon and Carbon work on paid Pro or a trial from an eligible premium device. Gemini 4 Argon leaves on Nov 30, 2026."],
      ["Google AI Ultra $99.99", "Daily drivers: 5x the Pro quota and priority access."],
      ["Google AI Ultra $199.99", "All-day agent use: 20x the Pro quota and the highest weekly limits."],
      ["Gemini Enterprise from $30/seat", "Organizations on Google Cloud. Covers the Antigravity App, CLI and IDE extensions, not the standalone Antigravity IDE."]
    ],
    skipIf: "You need a credit-card team plan with admin controls, want to bring your own API key, or sign in with a Google Workspace account. Individual plans are built for personal Google accounts, and teams go through Google Cloud."
  },
  "gemini-cli": {
    start: 0,
    bestBadge: "Best open-source terminal agent",
    plans: [
      { name: "Code Assist Standard", monthly: 22.8, annual: 228, seat: true, note: "Google lists $0.031232877/hour (monthly commitment) or $0.026027397/hour (12-month); 1,500 requests/user/day" },
      { name: "Code Assist Enterprise", monthly: 54, annual: 540, seat: true, note: "Google lists $0.073972603/hour (monthly) or $0.061643836/hour (12-month); 2,000 requests/user/day" }
    ],
    extraCost: "With a Gemini API key you pay per token instead of a seat (for example Gemini 3.1 Pro Preview $2 in / $12 out per million tokens, Gemini 3.8 Flash $0.75 / $3.75 through Dec 31, 2026). Free, Google AI Pro and Ultra subscriptions no longer work in Gemini CLI.",
    glance: { free: "No for individuals: Google sign-in for free, AI Pro and Ultra users ended June 18, 2026", models: "Gemini 3 and 2.5 (Auto); not optimized for Gemini 4 Argon", agents: "Terminal agent: subagents, plan mode, hooks, skills, MCP, headless mode", surface: "Terminal, open source (Apache 2.0)", team: "Code Assist ~$22.80/seat ($19 on 12-mo)" },
    guide: [
      ["Gemini API key (pay per token)", "Individuals since June 18, 2026: bring a paid Gemini API key and pay per token. Good for scripts and CI. Gemini 3.1 Pro Preview is $2 in / $12 out per million tokens."],
      ["Code Assist Standard ~$22.80/seat", "Companies on Google Cloud: 1,500 requests per user per day, plus Code Assist in VS Code and IntelliJ. About $19/seat on a 12-month commitment."],
      ["Code Assist Enterprise ~$54/seat", "Higher limits (2,000 requests per user per day) and code customization on your private repos. About $45/seat on a 12-month commitment."]
    ],
    skipIf: "You're an individual who wants a flat monthly plan. Google moved free, AI Pro and Ultra users to Antigravity CLI on June 18, 2026; Claude Code (from $20) or Antigravity (from $19.99) are the subscription options."
  }
};

// Comparison pages, keyed by tool pair (sorted ids joined by "|").
window.COMPARE_PAGES = {
  "bolt|lovable": { url: "lovable-vs-bolt/", label: "Lovable vs Bolt.new" },
  "cursor|windsurf": { url: "cursor-vs-windsurf/", label: "Cursor vs Devin Desktop (Windsurf)" },
  "claude-code|cursor": { url: "claude-code-vs-cursor/", label: "Claude Code vs Cursor" },
  "copilot|cursor": { url: "cursor-vs-copilot/", label: "Cursor vs GitHub Copilot" },
  "claude-code|copilot": { url: "copilot-vs-claude-code/", label: "GitHub Copilot vs Claude Code" },
  "claude-code|codex": { url: "claude-code-vs-codex/", label: "Claude Code vs OpenAI Codex" },
  "antigravity|cursor": { url: "cursor-vs-antigravity/", label: "Cursor vs Google Antigravity" },
  "claude-code|gemini-cli": { url: "gemini-cli-vs-claude-code/", label: "Gemini CLI vs Claude Code" },
  "codex|cursor": { url: "codex-vs-cursor/", label: "OpenAI Codex vs Cursor" }
};

// Dated pricing changes we track. Only sourced events.
window.PRICE_LOG = [
  { date: "2026-12-09", text: "CodeRabbit switched new customers from per-seat pricing to per-review Carrot credits (blog Dec 7, 2026; pricing page and plans docs checked Dec 9, 2026). 1 Carrot is $1 at list price. Essentials is 1 Carrot per review for up to 25 files, with 5 linked repos and 3 pre-merge checks. Advanced is 3 Carrots per review for up to 50 files, with 10 linked repos, 5 pre-merge checks, plus PR security review, Blast Radius, and Attack Surface Map. Enterprise is an annual Carrot commitment, up to 100 files per review, 20 linked repos, and 10 pre-merge checks. Max 500 files per review on any plan. No per-developer charge on per-review plans. Existing seat customers keep their plan and price. Old seat prices per developer per month: Essentials $30 monthly or $24 annual, Team $60 or $48, Advanced $90 or $72. PricingSaaS (Dec 8, 2026) says the Team plan is discontinued for new customers and folded into Essentials. Full story: https://codetoolpicker.com/coderabbit-per-review-pricing/", src: "https://www.coderabbit.ai/pricing" },
  { date: "2026-12-03", text: "Amazon released Ergo on Dec 1, 2026 (Amazon Frontier Model Research). Weights are free under the Amazon Ergo Open-Weights License: download, run, fine-tune, modify, redistribute, and commercial use, subject to the license and Acceptable Use Policy. A separate written agreement applies only when you offer Ergo or a fine-tune as a hosted API and combined revenue exceeds $20 million in any 12 months. The model is a 1.1T-parameter mixture of experts, 55B active per token, MXFP4, 1M context, 128K max output. On Bedrock, Global cross-region is $1.00 input / $3.00 output / $0.03 cache read / $1.25 cache write (30 min) per million tokens. US cross-region is $1.10 / $3.30 / $0.033 / $1.375. Standard, Flex, and Batch list the same rates. Speed is 400+ output tokens per second. Turbo mode is 2,200 in limited preview, pricing not announced. Bedrock: zero data retention, not used for training, IP indemnification for outputs. Smallest checkpoint is 626 GB. Full story: https://codetoolpicker.com/amazon-ergo-free-coding-model/", src: "https://aws.amazon.com/products/ergo/pricing/" },
  { date: "2026-12-02", text: "Google AI plan prices re-checked on Google's plans page (United States) and unchanged: Google AI Pro $19.99/mo ($199.99/yr), Google AI Ultra 5x $99.99/mo, Google AI Ultra 20x $199.99/mo. Separate from the subscription: AI Studio still lists monthly Gemini API credits of $10 on Pro, $40 on Ultra 5x, and $100 on Ultra 20x, and still says plan daily quota applies only inside the AI Studio web interface. Same day, OpenClaw v2026.12.1 (published 2026-12-02T05:55:13Z) shipped Sign in with Google (AI Ultra): an active Ultra plan, not Pro, five models, $0 per plan request in OpenClaw, daily per-model pools with unpublished sizes, and Gemini API Unpaid Services data terms. No December 2 entry on the Gemini API changelog. Full story: https://codetoolpicker.com/google-ai-ultra-plan-third-party-agents/", src: "https://one.google.com/about/google-ai-plans/" },
  { date: "2026-12-01", text: "Cursor was rebranded Grok Build on Nov 30, 2026. The desktop app is now the Grok Build desktop app, and Grok Build TUI is the companion terminal product. Legacy plans map to the closest new X Subscription tier, not an identical one: Hobby Free to Free $0; Start (India) Rs 649/mo to Plus $8/mo ($80/yr); Pro $20 to Premium $30 ($300/yr); Pro+ $60 to Super $100 ($1,000/yr); Ultra $200 to Ultra $200 ($2,000/yr); Teams Standard $40/user to a Teams Premium seat at $30; Teams Premium $120/user to a Teams Super seat at $100. Each new paid plan includes at least 2x the first-party coding usage of the legacy plan it replaces and drops the included third-party allowance. New plans use one weekly first-party pool (Grok 4.7, 4.6, 4.5, Composer 2.5) shared with Grok chat. Legacy plans keep two monthly pools, and Other Models are included on Pro, Pro+, Ultra, and Teams. Plus has no Auto, Cloud Agents, Automations, Bugbot, Origin, or third-party models (Fast off, medium effort). Premium and up bill third-party models at API list price from prepaid credit. Switching is optional and permanent. It cancels the Grok Build subscription and comes with a prorated refund. You can still move between legacy plans without switching. From Dec 7, tag @Build instead of @Cursor in Slack, GitHub, Linear, and Jira. Full story: https://codetoolpicker.com/cursor-is-now-grok-build/", src: "https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans" },
  { date: "2026-11-30", text: "SWE-2 billing starts Dec 1, 2026 (Pacific) on self-serve Devin Desktop and CLI: $0.50 input / $2.50 output / $0.05 cache reads per million tokens through Dec 31, then list $3 / $15 / $0.30 on Jan 1, 2027 (6x the December rate). SWE-2.1 stays free through Dec 8 (Pacific), then the same $0.50 / $2.50 / $0.05 through Jan 30, 2027, then list $2 / $10 / $0.20. SWE-2 Flash stays free until Dec 4, 2026 18:00 UTC, then $0.10 input / $0.50 output. Enterprise ACU has no free window for SWE-2 ($0.50 / $2.50 / $0.05 through Dec 31, then list). SWE-2.1 Ultrafast is $5 / $25 / $0.50 cache reads and is not part of any offer. These offers are Devin Desktop and Devin CLI, not Devin cloud sessions (SWE-2.1 is a preview there through Dec 22, 2026; Teams members can run up to 2 Free-mode cloud sessions at no cost). Full story: https://codetoolpicker.com/devin-swe-2-billing-dec-1/", src: "https://docs.devin.ai/desktop/models" },
  { date: "2026-11-27", text: "SWE-2.1 (Cognition, Nov 24) is free on self-serve plans in Devin Desktop and Devin CLI through Dec 8, 2026 (Pacific time), not in Devin cloud sessions. Dec 9, 2026 to Jan 30, 2027 it costs $0.50 input / $2.50 output / $0.05 cache reads per million tokens, then list $2 / $10 / $0.20. SWE-2.1 Ultrafast is $5 / $25 / $0.50 and not part of the offer. Also: GitHub's Copilot Fusion 30% model-cost discount on paid plans now runs through Dec 31, 2026 (was Nov 30). Score vs cost: https://codetoolpicker.com/terminal-bench-4-1-cost-per-point/", src: "https://docs.devin.ai/desktop/models" },
  { date: "2026-11-26", text: "Full pricing recheck of all 9 tools and every plan on the official pages. Two changes. 1) Devin Desktop (formerly Windsurf) Teams is now a flat $80 a month for the whole team, paid in as shared on-demand credits, for up to 100 members. The $40 per full seat fee is gone (Cognition's pricing page changed Nov 17-18, 2026; its billing docs now say every Teams subscription is a flat $80/month). Before, five full seats cost $200 a month; now the plan price is $80 and heavier teams top up credits. 2) Google Antigravity's models docs now list Gemini 4 Hydrogen on every plan, as the default model on Free and Google AI Plus, and Gemini 4 Carbon on paid Google AI Pro (it was Ultra only). Gemini 4 Argon, Gemini 3.8 Flash, GPT-OSS-120b and Claude 4.6 are all listed as leaving on Nov 30, 2026. Unchanged: Cursor (Free, Plus $8, Premium $30, Super $100, Ultra $200, Teams from $30/seat; $80/$300/$1,000/$2,000 a year), GitHub Copilot (Pro $10 with 1,500 credits, Pro+ $39 with 7,000, Max $100 with 20,000, Business $19, Enterprise $39), Claude (Pro $20 or $17 yearly, Max $100, Ultra $200, Team $25/$20 and $125/$100), Codex/ChatGPT (Go $8, Plus $20, Pro $100/$200/$500, Business $25 or $20 yearly), Antigravity plan prices ($19.99, $99.99, $199.99, Enterprise from $30/seat), Gemini Code Assist (about $22.80 and $54 per user), Lovable (Pro $25, Business $50), Bolt (Pro $25, Teams $30/member), Devin Free/Pro/Max ($0/$20/$200).", src: "https://docs.devin.ai/admin/billing/self-serve" },
  { date: "2026-11-26", text: "Devin Desktop model prices, from Cognition's models docs: SWE-2 stays free in Desktop and CLI on self-serve plans through Nov 30, 2026, then costs $0.50 input / $2.50 output / $0.05 cache reads per million tokens from Dec 1 to Dec 31, 2026, then list price $3 / $15 / $0.30. SWE-2 Flash is still free until Dec 4, 2026 18:00 UTC, then $0.10 / $0.50. Cognition's Nov 12 Teams post calls free SWE-2 in Desktop and CLI a permanent part of Teams, Pro and Max, so the docs and the blog still disagree.", src: "https://docs.devin.ai/desktop/models" },
  { date: "2026-11-26", text: "GPT-6.2 Codex usage correction, now with numbers. OpenAI Codex lead Tibo Sottiaux posted on Nov 25, 2026 (9:50 PM ET) that a billing mistake at the GPT-6.2 launch incorrectly discounted Astra and Sol usage for most users. Compared to the prior week, you reach limits 40% faster on GPT-6.2 Astra and 25% faster on Sol. Other models were not affected and past usage is not charged. Everyone on Go, Plus, Pro and Business gets one banked reset (online Nov 26, 2:26 AM ET). Plan prices and the pricing page estimates (6-50 Astra, 17-180 Sol per 5 hours on Plus) are unchanged. Full story: https://codetoolpicker.com/gpt-6-2-limits-40-percent-faster/", src: "https://x.com/thsottiaux/status/2125784147889393806" },
  { date: "2026-11-25", text: "Codex usage correction, from an OpenAI email readers posted on X (subject \"An update to Codex usage\"). The email says some GPT-6.2 Astra and Sol requests in Codex used less allowance than intended, including Ultrafast, that this is corrected so you may hit limits sooner, and that the subscription price is not changing. It gives no amount and no start date. Re-checked the Codex pricing page the same day: Plus and Standard Business estimates are still 6-50 local GPT-6.2 Astra messages and 17-180 Sol per 5 hours; Fast is still 2x and Ultrafast still 6x on included GPT-6.2 usage. Plan prices unchanged. The changelog's latest entry is still Codex CLI 0.172.0 on Nov 24, with no correction note. OpenAI has not published how much changed. Full story: https://codetoolpicker.com/codex-usage-correction-gpt-6-2/", src: "https://x.com/Im_IrushiK/status/2125562918389583973" },
  { date: "2026-11-23", text: "ChatGPT Business can now start with 1 paid seat, per OpenAI's Business overview, sign-up and billing help pages (updated Nov 22-23); the single-seat article still says availability is limited and the Business and Codex pricing pages still say 2+ users. Prices unchanged: Standard $25/mo or $20 billed yearly, Premium $125 or $100. For Codex, Standard gets the same 5-hour estimates as Plus ($20); Premium is 5x Standard with no 5-hour limit. Pro 100 ($100) is 10x Plus per OpenAI's Codex lead. Full story: https://codetoolpicker.com/chatgpt-business-1-seat-codex/", src: "https://help.openai.com/en/articles/8792828-chatgpt-business-overview" },
  { date: "2026-11-22", text: "New guide: Gemini subscription on Dec 2, what's confirmed vs rumored. On Nov 20, 2026 at 1:00 AM ET, Logan Kilpatrick replied \"December 2nd we take the first step\" after Kun Chen asked Google to allow Gemini subscriptions in any harness. He did not name Claude Code, Codex, Cursor, OpenCode or any plan. Google's Antigravity FAQ, still live Nov 22, says using third-party software with an Antigravity login is a Terms of Service violation; the documented path for a third-party agent is a Gemini Enterprise or Google AI Studio API key. Neon already runs in Antigravity on paid Google AI Pro ($19.99) and Ultra, Copilot Pro+ and up, Cursor Premium and up from prepaid credit, and the paid Gemini API at $3 / $0.15 cached / $15 per million tokens. Carbon and Argon still go from $2 / $10 to $4 / $20 on Dec 1, a separate confirmed date. Full story: https://codetoolpicker.com/gemini-subscription-dec-2/", src: "https://x.com/OfficialLoganK/status/2123657759896007035" },
  { date: "2026-11-22", text: "Re-checked Google's Antigravity models and pricing pages. Claude Sonnet 4.6, Claude Opus 4.6 and GPT-OSS-120b are now listed as being removed on Nov 30, 2026, not Nov 18 (Google had already moved the date from Nov 2 to Nov 18). After the removal, Antigravity Free and Google AI Plus keep Gemini 3.8 Flash; paid Google AI Pro and Ultra keep Claude through Sonnet 5.5 and Opus 5.5 (Pro: non-trial only). We updated the free tools, Cursor vs Antigravity and Claude Code alternatives pages. Full story: https://codetoolpicker.com/free-ai-coding-tools/", src: "https://antigravity.google/docs/models/" },
  { date: "2026-11-20", text: "Google released Gemini 4 Neon on Nov 18, 2026: Gemini API paid tier only, $3 input / $0.15 cached / $15 output per million tokens, flat across 1M context. Same list price in GitHub Copilot (Pro+, Max, Business, Enterprise) and Cursor (prepaid credit, Premium and up). In Antigravity on paid Google AI Pro ($19.99) and Ultra, where it is the default model (512K context) and Orchestrator (Neon) pairs it with Hydrogen. Artificial Analysis Coding Agent Index v2.1: Antigravity CLI + Neon (xhigh) 59 at $6.86 a task vs Claude Code + Opus 5.5 (max) 58 at $12.61 and Codex + GPT-6.2 Astra (max) 53 at $5.12. From Dec 1 Neon is 25% cheaper per token than Gemini 4 Carbon ($4 / $20). Full story: https://codetoolpicker.com/gemini-4-neon-vs-opus-5-5-vs-gpt-6-2-astra/", src: "https://ai.google.dev/gemini-api/docs/pricing" },
  { date: "2026-11-19", text: "Microsoft released MAI Code 2 and MAI Code 2 Flash in GitHub Copilot on Nov 17, 2026. Copilot per million tokens: MAI Code 2 $0.50 input / $0.025 cached / $2.50 output, Flash $0.05 / $0.005 / $0.25, both 50% promotional rates until May 17, 2027, then $1 / $0.05 / $5 and $0.10 / $0.01 / $0.50. MAI Code 2 on Pro, Pro+, Max, Business and Enterprise; Flash also on Free and Student (auto model selection only). Legacy annual premium-request multipliers: MAI Code 2 1x, Flash 0.33x. Gemini 4 Neon added Nov 18 at $3 / $15 on Pro+ and up. Full story: https://codetoolpicker.com/mai-code-2-vs-code-2-flash/", src: "https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing" },
  { date: "2026-11-18", text: "OpenAI released GPT-6.2 Astra and GPT-6.2 Sol on Nov 17, 2026 in ChatGPT Work, Codex and the API (not regular Chat). API per million tokens: Astra $8 input / $0.40 cached / $40 output (GPT-6 Astra was $10 / $1 / $50); Sol $2 / $0.10 / $10, unchanged from GPT-6.1 Sol. ChatGPT plans: Plus, Pro, Enterprise and Edu (Business listed in docs, not in the launch post); Free and Go stay on GPT-6 Luna. Plus estimates per 5 hours: Astra 6-50, Sol 17-180 local messages. Ultrafast: Sol on Pro $200, both on Pro $500. GitHub Copilot added both on Pro+, Max, Business and Enterprise at list price. Cursor still lists no GPT-6 models. Full story: https://codetoolpicker.com/gpt-6-2-astra-vs-sol/", src: "https://learn.chatgpt.com/docs/pricing" },
  { date: "2026-11-16", text: "New guide: Gemini 4 Carbon vs Hydrogen for coding. Gemini API prices (checked Nov 16, 2026): Hydrogen (released Nov 12) $1.50 input / $7.50 output / $0.075 cached per million tokens, with a free tier; Carbon (released Nov 10) and Argon $2 / $10 / $0.10 through Nov 30, 2026, then $4 / $20 / $0.20 from Dec 1, the same per-token price as Claude Opus 5.5. Cursor and Copilot docs say they follow the Dec 1 Carbon price. Antigravity: Carbon on Google AI Ultra only, Hydrogen on paid Pro and Ultra, Orchestrator (Argon) on Pro and Orchestrator (Carbon) on Ultra; Antigravity CLI 1.5.8 adds both with a GEMINI_API_KEY. Copilot: Carbon on Pro+, Max, Business, Enterprise; Hydrogen on Pro and up; GitHub retires Gemini 4 Argon and Gemini 3.8 Flash (plus Claude Fable 5, Haiku 4.5, Grok 4.6, Kimi K3) on Dec 14, 2026, suggesting Carbon and Hydrogen. Cursor: both on Premium and up from prepaid credit. Full story: https://codetoolpicker.com/gemini-4-carbon-vs-hydrogen/", src: "https://ai.google.dev/gemini-api/docs/pricing" },
  { date: "2026-11-15", text: "New guide: Claude Code is down? Your backup plan. On Nov 13, 2026 Anthropic logged two incidents (times in ET, from UTC stamps on status.claude.com): logins to Claude.ai and Claude Code failed 4:58-6:58 AM ET; elevated errors on claude.ai, the Claude API and Claude Code ran 8:09-10:38 AM ET. Root cause unpublished. The guide covers how to check status.claude.com (status.anthropic.com served the same page), how to tell a local problem from an outage, and backups ranked by switch speed with current plan prices from our tool data: Codex (Free / Go $8 / Plus $20), Cursor (Free / Plus $8 Grok-only / Premium $30), Copilot (Free / Pro $10), Devin Desktop (Free / Pro $20, re-checked Nov 15), Antigravity (Free / Google AI Pro $19.99) and Gemini CLI (API key or Code Assist, no Google AI plan login since June 18, 2026), and Aider (free, pay another provider). Keep a second CLI, a non-Anthropic API key, and a shared AGENTS.md ready. Full story: https://codetoolpicker.com/claude-code-down-backup/", src: "https://status.claude.com/" },
  { date: "2026-11-15", text: "Re-checked Cognition's Nov 12 Teams plan changes and pricing. List prices unchanged: Free $0, Pro $20, Max $200, Teams $80/month minimum plus $40 per full seat (5 full seats = $200), cap 100 members, Desktop included on every seat, 2 concurrent Free-mode SWE-2 cloud sessions per Teams member, SAML/OIDC SSO, 3-tier cost controls, standard BAA on request, quota seats still described as retiring in 30 days from Nov 12 (around Dec 12) with no published definition versus full and flex seats. The Nov 12 blog and the pricing page list free SWE-2 on Pro, Max and Teams with no end date; models docs (tables still dated Nov 9) still say SWE-2 is free on self-serve Desktop/CLI through Nov 30, 2026, then $3/$15/$0.30, and that this does not apply to Devin cloud sessions. On Nov 13 Cognition launched Devin Apps: private, sign-in-required web apps served from Devin's cloud machine, billed for machine uptime; no per-hour rate or plan availability published, and docs say the feature is rolling out gradually. Full story: https://codetoolpicker.com/devin-vs-windsurf/", src: "https://devin.ai/blog/devin-teams-plan" },
  { date: "2026-11-13", text: "Cognition updated the Devin Teams plan on Nov 12, 2026 (re-checked Nov 13). Teams is limited to 100 members, down from 200 (accounts already over 100 keep current members but cannot add more until they are under 100). The $80/month figure is a minimum, not an add-on on top of every seat: 0 or 1 full seat still costs $80 (the rest is prepaid on-demand credits); 2 full seats cost $80; 5 full seats cost $200. Full seats remain $40/month with a Pro-equivalent quota; flex seats are free and share on-demand credits; every seat includes Devin Desktop. Teams adds SAML/OIDC SSO, cost controls with 3 usage tiers, centralized billing, 2 concurrent Free-mode SWE-2 cloud sessions per user, and a standard BAA on request. Cognition also said it is retiring quota seats in 30 days and that free SWE-2 in Devin Desktop and CLI is now a permanent part of Teams, Pro and Max; the models docs (tables dated Nov 9) still say SWE-2 is free on self-serve Desktop/CLI through Nov 30, 2026, then $3/$15/$0.30. Individual list prices unchanged: Free $0, Pro $20, Max $200. Full story: https://codetoolpicker.com/devin-vs-windsurf/", src: "https://devin.ai/blog/devin-teams-plan" },
  { date: "2026-11-13", text: "Codex limits check: Codex did not become unlimited. On Nov 12, 2026 OpenAI activated a banked reset (one-time, redeemed by you, expires). Plus is unchanged (5-hour window plus weekly limit). Pro plans have no 5-hour limit; OpenAI's Codex lead posted Nov 8 that Pro 100, 200 and 500 are 10x, 20x and 50x Plus. OpenAI says that starting in December, Plus, Pro and Business usage will be shared across ChatGPT and Codex and measured in tokens (Instant chat excluded); no exact date published. Plan prices unchanged. Full story: https://codetoolpicker.com/codex-usage-limits/", src: "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" },
  { date: "2026-11-11", text: "Anthropic released Claude Fable 5.2 on Nov 9, 2026 at $8 input and $40 output per million tokens (Fable 5.1 was $10/$50), twice Opus 5.5 ($4/$20); cache reads $0.20 on both. Claude Pro and Team standard seats get Fable included until Nov 16, 2026 at 11:59 PM PT (up to 50% of weekly limits), then it runs on usage credits again; Max, Ultra and Team premium include it up to 50% of weekly limits. Claude plan prices unchanged. GitHub Copilot now lists Fable 5.2 (replacing 5.1) on Pro+ and up at provider list price. Full story: https://codetoolpicker.com/claude-fable-5-2-vs-opus-5-5/", src: "https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers" },
  { date: "2026-11-10", text: "GitHub Copilot became a built-in agent in JetBrains Air on Nov 3, 2026. Local tasks in JetBrains IDEs and Air Teams cloud tasks bill to your Copilot plan, not JetBrains AI credits; Air cannot show or cap Copilot usage. Checked JetBrains AI plans: AI Pro $10 (10 credits at $1 each) and AI Ultimate $30 (35 credits) for individuals; Air Business plan $20 per AI seat a month, credits extra. Copilot plans unchanged (Pro $10 with 1,500 credits, Pro+ $39 with 7,000). Full story: https://codetoolpicker.com/jetbrains-air-subscriptions/", src: "https://github.blog/changelog/2026-11-03-github-copilot-is-now-available-in-jetbrains-air/" },
  { date: "2026-11-09", text: "Cursor launched Live Apps on Nov 5, 2026: a cloud agent builds a web app, provisions Postgres, adds Cursor sign-in, hosts it and publishes after security checks. It needs a plan with cloud agents (Premium $30 and up, Teams, Enterprise or legacy paid; not Free or Plus $8). Cursor has not published hosting or database limits or prices. Cursor plan prices unchanged. Re-checked Lovable and Bolt: Lovable Pro $25 and Business $50 unchanged; correction: annual billing is $250 and $500 a year (we had $252 and $504). Bolt Pro $25 ($18/mo annual) and Teams $30/member unchanged. Full story: https://codetoolpicker.com/cursor-live-apps-vs-lovable-bolt/", src: "https://cursor.com/docs/cloud-agent/apps" },
  { date: "2026-11-06", text: "Cognition launched SWE-2 Flash on Nov 4, 2026 for Devin Desktop and Devin CLI (not Devin Cloud). Docs: free until Dec 4, 2026 18:00 UTC, then $0.10/M input, $0.01/M cache reads, $0.125/M cache writes, $0.50/M output (Medium, High and Max share that rate). Medium is on Free; High and Max need a paid plan. SWE-2 stays free on self-serve Desktop/CLI through Nov 30, 2026 (not cloud), then list price $3.00/M input, $15.00/M output, $0.30/M cache input. Devin plan prices re-checked Nov 6 and unchanged (Free $0, Pro $20, Max $200, Teams $80 + $40/seat). Full story: https://codetoolpicker.com/swe-2-flash-vs-swe-2/", src: "https://docs.devin.ai/desktop/models" },
  { date: "2026-11-05", text: "Re-checked Cursor and OpenAI ahead of OpenAI's proposed Nov 12, 2026 shutoff of OpenAI models in Cursor (still not confirmed; Cursor may end access sooner). Cursor plans unchanged (Plus $8, Premium $30, Super $100, Ultra $200); its newest OpenAI model is still GPT-5.6 Sol at $4/$20 per million tokens, promo through Nov 21. OpenAI API: GPT-6.1 Sol $2/$10, GPT-6.1 Terra $1/$5. Your own OpenAI key in Cursor covers local Chat and Agent only and needs Premium or a legacy plan. Codex Plus $20 includes GPT-6.1 Sol and Terra. Copilot Pro $10 includes GPT-6.1 Terra; GPT-6.1 Sol starts at Pro+ $39. Full story: https://codetoolpicker.com/cursor-openai-cutoff/", src: "https://help.openai.com/en/articles/20001506-using-openai-models-in-cursor" },
  { date: "2026-11-04", text: "Re-checked every $100 and $200 coding plan. Claude unchanged (Max $100: 5x Pro every five hours and every week; Ultra $200: 10x Pro weekly, no five-hour limit for verified accounts). Anthropic's docs say the Max/Ultra API credits ($100/$200 a month) don't apply to interactive Claude Code or usage credits. Copilot Max $100 lists $200 in AI credits: $100 base plus a $100 flex allotment GitHub says may change. Kiro tiers are 1,000/2,000/5,000/10,000 credits for $20/$40/$100/$200, and since Nov 1, 2026 a first upgrade from Free gets the rest of the month on Pro free plus 500 trial credits (was a $20 credit). Cursor, Google AI Ultra, ChatGPT Pro and Devin Max prices unchanged. Full story: https://codetoolpicker.com/claude-max-vs-ultra/", src: "https://claude.com/pricing" },
  { date: "2026-11-03", text: "Google is shutting down Jules: sessions can be finished until Nov 11, 2026, then Jules is read-only, and it winds down Dec 31. Jules had its own task limits (15/day free, 100/day on Google AI Pro, 300/day on Ultra); Antigravity, which Google points users to, has no Google-hosted cloud runs yet and uses the shared plan quota. Also: Antigravity's models page now says Claude Sonnet 4.6, Claude Opus 4.6 and GPT-OSS-120b will be removed on Nov 18, 2026 (was Nov 2). Copilot plan prices and credits re-checked, unchanged. Full story: https://codetoolpicker.com/jules-alternatives/", src: "https://jules.google/docs/changelog/2026-10-29/" },
  { date: "2026-11-02", text: "Re-checked Claude plans. On Oct 30, 2026 Anthropic renamed Max 5x to Max (still $100) and Max 20x to Ultra ($200, now shown on the pricing page). Ultra gives 10x Pro usage per week and drops the five-hour limit for verified accounts (newer accounts keep a temporary one until verified); weekly limits stay. Max includes $100 a month in API credits, Ultra $200.", src: "https://claude.com/pricing" },
  { date: "2026-11-02", text: "Checked GitHub Copilot Fusion (GA Oct 28). Artificial Analysis Coding Agent Index: Copilot Fusion (max) scores 60 vs 62 for Claude Code with Opus 5.5, at $5.59 a task vs $11.42 (about 559 AI credits, 391 with the 30% Fusion discount through Nov 30). Fusion bills each model at its standard rate and only uses models in your plan. Also: tampered Claude Code extension 2.1.312/2.1.313 was served from Cursor's marketplace on Oct 29; npm, the VS Code Marketplace and Open VSX were not affected. https://codetoolpicker.com/ai-coding-cost-per-task/#fusion", src: "https://artificialanalysis.ai/agents/coding-agents/comparisons/claude-code-vs-github-copilot" },
  { date: "2026-10-30", text: "Checked ChatGPT Pro Codex limits. OpenAI canceled the Pro 200 reduction it announced Sep 29: accounts on the higher Work and Codex allowance keep it, lower ones doubled to match, price stays $200. Pro 100 and Pro 500 now get 2x their previous Work and Codex allowance; Plus unchanged; Business Premium increasing (no figure). OpenAI publishes no multiples, so 20x to 10x was never official. Since Oct 28, eligible subscriptions get monthly API credits: Pro $100/$200/$500, Business $20 per Standard and $100 per Premium seat (max $500 per workspace); they don't add ChatGPT or signed-in Codex usage. Full story: https://codetoolpicker.com/chatgpt-pro-codex-limits/", src: "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers" },
  { date: "2026-10-29", text: "Checked cost per task. Artificial Analysis Coding Agent Index v2.0: Claude Code with Opus 5.5 $11.42 a task at API prices, Sonnet 5.5 $13.30, Antigravity CLI with Gemini 4 Argon $11.73, Codex with GPT-6.1 Sol $1.50. Antigravity: Google AI Pro now has Gemini 4 Argon on a separate weekly-only quota (Google forum moderator, Oct 15). Kiro's pricing page still says Claude Sonnet 5 and Opus 5 while its models page lists Opus 5.5 and Sonnet 5.5 on all paid plans; we follow the models page. New: https://codetoolpicker.com/ai-coding-cost-per-task/", src: "https://artificialanalysis.ai/agents/coding-agents" },
  { date: "2026-10-28", text: "Checked every Claude Code alternative. Claude plans unchanged (Pro $20 or $17 annual, Max from $100, Team $25/$20 standard and $125/$100 premium seats). Kiro's models page lists Claude Opus 5.5 (2.0x credits) and Sonnet 5.5 (1.3x) on all paid plans; Kiro Free has Sonnet 4.5. Copilot Business and Enterprise include Claude Opus 5.5; Copilot Pro does not. OpenCode Go ($10) includes Claude Haiku 5.5 only. Zed Pro bills hosted models at API price plus 10%; Augment adds a 40% service fee; Warp Build is $20 ($18 annual) with $20 of usage at API rates. Full list: https://codetoolpicker.com/claude-code-alternatives/", src: "https://kiro.dev/docs/models/" },
  { date: "2026-10-27", text: "Checked every free plan. Google Antigravity's models page says Claude Sonnet 4.6, Claude Opus 4.6 and GPT-OSS-120b will be removed on Nov 2, 2026, leaving Gemini 3.8 Flash on Free and Google AI Plus; Claude Sonnet/Opus 5.5 stay on paid (non-trial) Google AI Pro. Copilot Free: 2,000 completions a month, auto model only. Codex Free: GPT-6 Luna in the desktop app, subject to rollout. Kiro Free: 50 credits with Claude Sonnet 4.5, rate limited. Full list: https://codetoolpicker.com/free-ai-coding-tools/", src: "https://antigravity.google/docs/models/" },
  { date: "2026-10-26", text: "Re-checked Cursor and OpenAI Codex. Cursor plans unchanged (Plus $8 Grok-only, Premium $30, Super $100, Ultra $200; Teams $30/$100/$200 per seat). Cursor's model list has no GPT-6 models: its newest OpenAI model is GPT-5.6 Sol at $4/$20 per million tokens (promo through Nov 21, 2026), vs GPT-6.1 Sol at $2/$10 on OpenAI's API. Codex plans unchanged (Free, Go $8, Plus $20, Pro $100/$200/$500, Business $25 or $20 annual). New Pro $200 subscriptions get a lower allowance than before (earlier subscribers keep the old one through Oct 29). Correction: Codex-only seats in ChatGPT Business are a legacy seat type, only for workspaces that added them before June 24, 2026. Published OpenAI Codex vs Cursor: https://codetoolpicker.com/codex-vs-cursor/", src: "https://help.openai.com/en/articles/8792828-chatgpt-business-overview" },
  { date: "2026-10-23", text: "Correction: GitHub Copilot Pro ($10) includes Claude Sonnet 5.5, Sonnet 5 and Haiku 5.5 but not Claude Opus 5.5, Fable 5.1, GPT-6.1 Sol or Gemini 4 Argon. Those start at Pro+ ($39). Our Oct 21 note said Opus 5.5 was on Pro; it isn't. Also published usage limits compared: https://codetoolpicker.com/usage-limits-compared/", src: "https://docs.github.com/en/copilot/get-started/plans" },
  { date: "2026-10-22", text: "Re-checked Cursor: plans unchanged (Free, Plus $8 Grok-only, Premium $30, Super $100, Ultra $200; $80/$300/$1,000/$2,000 a year; Teams $30/$100/$200 per seat). Confirmed Claude and other third-party models aren't on Free or Plus and are billed at API list price from prepaid credit on Premium and up. New to our data: on Teams and Enterprise, most third-party models add a Cursor Token Rate of $0.25 per million tokens.", src: "https://cursor.com/docs/models-and-pricing" },
  { date: "2026-10-22", text: "Added Gemini CLI. Google stopped serving Gemini CLI for free, Google AI Pro and Ultra sign-ins on June 18, 2026 (moved to Antigravity CLI). It still works with paid Gemini API keys and Gemini Code Assist Standard (about $22.80/user/mo, $19 on a 12-month commitment) or Enterprise (about $54, $45 on 12 months). Claude Team now lists up to $500/month in pooled API credits.", src: "https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals" },
  { date: "2026-10-21", text: "Re-checked GitHub Copilot: unchanged (Free, Pro $10 with 1,500 AI credits, Pro+ $39 with 7,000, Max $100 with 20,000, Business $19/seat, Enterprise $39/seat). Copilot Pro+ and up list Claude Opus 5.5 (Pro gets Sonnet 5.5; corrected Oct 23), and Pro and up can hand tasks to Anthropic's Claude agent (preview).", src: "https://docs.github.com/en/copilot/get-started/plans" },
  { date: "2026-10-20", text: "Added OpenAI Codex (Free, Go $8, Plus $20, Pro $100/$200/$500, Business $25/seat) and Google Antigravity (Free, Google AI Pro $19.99, Ultra $99.99/$199.99, Gemini Enterprise from $30/seat) to the picker, calculator and this guide. Re-checked Cursor: unchanged.", src: "https://antigravity.google/pricing" },
  { date: "2026-10-14", text: "OpenAI retired GPT-5.5 from Codex for ChatGPT sign-in. API-key sessions weren't affected.", src: "https://developers.openai.com/codex/pricing" },
  { date: "2026-10-19", text: "Re-verified all 26 plans on official pricing pages. Added annual prices: Lovable Pro $21/mo and Business $42/mo billed annually, Bolt Pro $18/mo and Teams $27/member billed annually.", src: "https://lovable.dev/pricing" },
  { date: "2026-10-16", text: "Cursor is now sold as The X Subscription: Plus $8, Premium $30, Super $100, Ultra $200. Plus is Grok-only; Claude/GPT in Cursor cost extra at API list price. (Date we first recorded it.)", src: "https://docs.x.ai/x-subscription/pricing" },
  { date: "2026-06-02", text: "Cognition renamed Windsurf to Devin Desktop. Same IDE, plans and prices; windsurf.com redirects to devin.ai.", src: "https://devin.ai/blog/windsurf-is-now-devin-desktop" },
  { date: "2026-05-19", text: "Google added a $100/month Google AI Ultra tier (5x Pro quota for Antigravity) and cut the top Ultra tier from $250 to $200/month (20x Pro).", src: "https://antigravity.google/blog/changes-to-antigravity-plans/" }
];

// ---------------------------------------------------------------------------
// LINK MAP: the single source for every outbound "Try X" / "Get started" button,
// on tool cards, quiz results, comparison verdicts, pricing rows and the "Ship your app" stack.
// To switch on an affiliate link once a program approves us:
//   1) paste the issued link into `url`, 2) set affiliate: true (and `perk` if the link gives
//   readers a real discount), 3) run `node scripts/prerender.js`, 4) push.
// Affiliate links automatically get rel="sponsored nofollow noopener", a "referral" tag and a
// disclosure line. NEVER put a link here that a program hasn't actually issued to us.
// Program research (commission, cookie, signup URL): /workspace/affiliate-programs.md (Oct 20, 2026).
window.LINKS = {
  // AI coding tools
  cursor: { name: "Cursor", url: "https://cursor.com", affiliate: false },           // no program (referrals closed Jul 23, 2026)
  copilot: { name: "GitHub Copilot", url: "https://github.com/features/copilot", affiliate: false }, // no program
  "claude-code": { name: "Claude Code", url: "https://claude.com/product/claude-code", affiliate: false }, // no program
  windsurf: { name: "Devin Desktop", url: "https://devin.ai", affiliate: false },     // credits-only referral
  lovable: { name: "Lovable", url: "https://lovable.dev", affiliate: false },         // Impact application in review
  bolt: { name: "Bolt.new", url: "https://bolt.cello.so/aLdglbfmlfZ", affiliate: true,
    perk: "Signing up through this link gives you 20% off your first Bolt subscription (3 months on monthly billing, or your first annual payment)." },
  codex: { name: "OpenAI Codex", url: "https://developers.openai.com/codex", affiliate: false }, // in-product credits only
  antigravity: { name: "Google Antigravity", url: "https://antigravity.google", affiliate: false }, // no program
  "gemini-cli": { name: "Gemini CLI", url: "https://geminicli.com", affiliate: false }, // no program (open source)
  // Ship your app: hosting
  vercel: { name: "Vercel", url: "https://vercel.com", affiliate: false },            // no program
  netlify: { name: "Netlify", url: "https://join.netlify.com/sfop8nkiwjbv", affiliate: true }, // PartnerStack partner link (approved Oct 30, 2026)
  railway: { name: "Railway", url: "https://railway.com", affiliate: false },         // 15% x 12 mo (self-serve)
  render: { name: "Render", url: "https://render.com", affiliate: false },            // no program
  // Database
  supabase: { name: "Supabase", url: "https://supabase.com", affiliate: false },      // no program
  neon: { name: "Neon", url: "https://neon.com", affiliate: false },                  // credits pilot only
  // Code review
  coderabbit: { name: "CodeRabbit", url: "https://www.coderabbit.ai", affiliate: false }, // Dub, $30/lead (apply)
  // Domains
  cloudflare: { name: "Cloudflare Registrar", url: "https://www.cloudflare.com/products/registrar/", affiliate: false },
  porkbun: { name: "Porkbun", url: "https://porkbun.com", affiliate: false },         // Ambassador program (apply)
  namecheap: { name: "Namecheap", url: "https://www.namecheap.com", affiliate: false } // Impact (apply)
};
window.ctpLink = function (id) {
  const l = (window.LINKS || {})[id];
  if (!l) throw new Error("ctpLink: no LINKS entry for " + id);
  return { href: l.url, aff: !!l.affiliate, perk: l.perk || "", name: l.name,
    rel: l.affiliate ? "sponsored nofollow noopener" : "noopener" };
};
// Keep TOOL_DATA in sync with the link map (app.js, calc.js and render.js read t.affiliateUrl).
(window.TOOL_DATA || []).forEach(function (t) {
  const l = window.LINKS[t.id];
  if (!l) return;
  t.affiliate = !!l.affiliate;
  if (l.affiliate) t.affiliateUrl = l.url; else delete t.affiliateUrl;
});

// "Ship your app": what readers need after they pick a tool. Prices checked 2026-10-20 on
// vercel.com/pricing, netlify.com/pricing, railway.com/pricing, render.com/pricing,
// supabase.com/pricing, neon.com/pricing. CodeRabbit line rechecked 2026-12-09
// (new customers are per review; existing seat prices are unchanged).
window.STACK = [
  { group: "Hosting", why: "Where your app lives once it works on your machine.", items: [
    { id: "vercel", fit: "Next.js and front-end apps", price: "Hobby free (personal, non-commercial); Pro $20/mo per developer seat" },
    { id: "netlify", fit: "Static sites and front ends, unlimited Pro members", price: "Free; Personal $9/mo; Pro $20/mo with unlimited members" },
    { id: "railway", fit: "Back ends, workers and databases with no server setup", price: "Free trial $5 credit; Hobby $5/mo incl. $5 usage; Pro $20/mo" },
    { id: "render", fit: "Heroku-style web services, cron jobs and Postgres", price: "Hobby $0 + compute; Pro $25/mo + compute" }
  ] },
  { group: "Database and auth", why: "Most AI-built apps need a Postgres database and logins.", items: [
    { id: "supabase", fit: "Postgres + auth + storage in one; Lovable and Bolt connect to it", price: "Free (2 projects, pause after 1 week idle); Pro from $25/mo" },
    { id: "neon", fit: "Serverless Postgres with branching, pay for what you use", price: "Free (100 projects); paid plans usage-based" }
  ] },
  { group: "Code review", why: "AI writes code fast; something should read it before it ships.", items: [
    { id: "coderabbit", fit: "AI review on every pull request, in GitHub or GitLab", price: "Free for public repos. New: per review, 1 Carrot = $1. Existing seats unchanged." }
  ], note: "Already paying for Copilot or Codex Plus? Both include AI pull request review, so try that first." },
  { group: "Domain name", why: "A real domain for your app.", items: [
    { id: "cloudflare", fit: "Domains at cost with no markup", price: "Wholesale price per TLD" },
    { id: "porkbun", fit: "Cheap domains with free WHOIS privacy", price: "Varies by TLD" },
    { id: "namecheap", fit: "Popular registrar with hosting and email add-ons", price: "Varies by TLD" }
  ] }
];

// Advertise page checkout links. Paste a Stripe Payment Link (https://buy.stripe.com/...) to show a
// "Pay by card" button for that package, then run `node scripts/prerender.js`. Empty = email only.
window.CHECKOUT = {
  "founding-full": "https://buy.stripe.com/4gM7sE1nc0gU7v25v2dEs00",     // Founding sponsor, all placements, $300/mo
  "founding-guides": "https://buy.stripe.com/8x2eV64zoaVy8z61eMdEs01",   // Founding sponsor, guide + pricing pages, $150/mo
  featured: "https://buy.stripe.com/aFa00c4zo8Nq16EcXudEs03",            // Featured listing, $99/mo
  newsletter: ""           // Newsletter sponsorship, $49/issue (once the list launches)
};

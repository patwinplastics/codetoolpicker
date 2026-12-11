// Prerender the tool cards and comparison table into index.html so crawlers and
// AI chatbots that don't run JavaScript see the full comparison, and regenerate
// llms-full.txt from data.js. Run: node scripts/prerender.js [YYYY-MM-DD]
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data.js"));
require(path.join(root, "render.js"));
require(path.join(root, "guides.js")); // homepage guide cards; see field docs at the top of guides.js
const tools = window.TOOL_DATA;
const R = window.CTP_RENDER;
const P = window.PRICING;
const checked = process.argv[2] || new Date().toISOString().slice(0, 10);
const money = (n) => (n == null ? "Usage-based" : n === 0 ? "Free" : `$${n}/mo`);

const cards = tools.map((t) => R.card(t, "")).join("");
const table = tools.map(R.glanceRow).join("");

const idx = path.join(root, "index.html");
let html = fs.readFileSync(idx, "utf8");
const put = (name, content) => {
  const re = new RegExp(`<!-- PRERENDER:${name} -->[\\s\\S]*?<!-- /PRERENDER:${name} -->`);
  if (!re.test(html)) throw new Error(`marker ${name} missing`);
  html = html.replace(re, `<!-- PRERENDER:${name} -->${content}\n      <!-- /PRERENDER:${name} -->`);
};
put("cards", cards);
put("table", table);
put("guides", window.CTP_GUIDES.render(checked));
fs.writeFileSync(idx, html);

// ---- Pricing guide page (ai-coding-tool-pricing/) ----
const fmtYear = (pl) => (pl.annual == null ? "Not listed" : pl.annual === 0 ? "$0" : `$${pl.annual.toLocaleString("en-US")}${pl.seat ? "/seat" : ""}/yr (≈$${Math.ceil(pl.annual / 12)}${pl.seat ? "/seat" : ""}/mo)`);
const num = (n) => (n % 1 ? n.toFixed(2) : String(n));
const fmtMonth = (pl) => {
  if (pl.monthly === 0) return "$0";
  const seat = pl.seat ? "/seat" : "";
  if (pl.minimum != null) return `$${num(pl.minimum)}/mo minimum; $${num(pl.monthly)}${seat}/mo`;
  return `${pl.base ? `$${pl.base}/mo + ` : ""}$${num(pl.monthly)}${seat}/mo`;
};
const planSections = tools.map((t) => {
  const p = P[t.id];
  return `
    <section class="panel" id="plans-${t.id}">
      <h2>${t.name}: which plan do you need?</h2>
      <p class="meta"><span class="badge best">${p.bestBadge}</span> &nbsp;Pricing source: <a href="${t.pricingUrl}" rel="noopener">${t.pricingUrl.replace("https://", "")}</a></p>
      <div class="table-scroll"><table class="plan-table">
        <thead><tr><th>Plan</th><th>Monthly billing</th><th>Annual billing</th><th>What you get</th></tr></thead>
        <tbody>${p.plans.map((pl) => `<tr><td>${pl.name}</td><td>${fmtMonth(pl)}</td><td>${fmtYear(pl)}</td><td>${pl.note || ""}</td></tr>`).join("")}</tbody>
      </table></div>
      <h3>Which plan you actually need</h3>
      <ul>${p.guide.map(([n, w]) => `<li><strong>${n}:</strong> ${w}</li>`).join("")}</ul>
      <p class="meta"><strong>Not included:</strong> ${p.extraCost}</p>
      <p class="skip"><strong>Skip ${R.short(t.name)} if:</strong> ${p.skipIf}</p>
      <div class="cta-row" style="margin-top:12px">
        ${R.tryBtn(t.id, `${t.freeTier ? "Try" : "Get"} ${R.short(t.name)}${t.freeTier ? " free" : ""}`, "btn-primary")}
        <a class="btn" href="#calc" data-calc="${t.id}">Estimate ${R.short(t.name)} cost</a>
      </div>
      ${R.disclosure([t.id])}
    </section>`;
}).join("");
const log = window.PRICE_LOG.map((e) => `<li><time datetime="${e.date}">${e.date}</time>${e.text} <a href="${e.src}" rel="noopener">Source</a></li>`).join("");
const pg = path.join(root, "ai-coding-tool-pricing", "index.html");
if (fs.existsSync(pg)) {
  let ph = fs.readFileSync(pg, "utf8");
  const putP = (name, content) => {
    const re = new RegExp(`<!-- PRERENDER:${name} -->[\\s\\S]*?<!-- /PRERENDER:${name} -->`);
    if (!re.test(ph)) throw new Error(`pricing marker ${name} missing`);
    ph = ph.replace(re, `<!-- PRERENDER:${name} -->${content}\n      <!-- /PRERENDER:${name} -->`);
  };
  putP("table", table.replace(/href="#tool-/g, 'href="#plans-'));
  putP("plans", planSections);
  putP("log", log);
  fs.writeFileSync(pg, ph);
}

const lines = [
  "# CodeToolPicker: full text",
  `Independent AI coding tool comparison. Source: https://codetoolpicker.com/ . Data checked ${checked} on official vendor pricing pages; confirm prices on vendor sites.`,
  "",
  "Editorial policy: rankings are not for sale. Sponsors and affiliate links are labeled and never change recommendations, quiz logic, or comparison data.",
  "Contact (sponsorships, corrections): sponsors@codetoolpicker.com",
  "",
  "See also: https://codetoolpicker.com/ai-coding-tool-pricing/ (all 41 plans across 9 tools, which one you need, cost calculator, pricing change log)",
  "See also: https://codetoolpicker.com/lumo-code-vs-claude-code/ (Lumo Code vs Claude Code, Proton launch Dec 10, 2026, checked Dec 11, 2026 on proton.me/blog/lumo-code-api by Eamonn Maguire, The New Stack Dec 10, 2026 by Paul Sawers, proton.me/lumo/pricing, and proton.me/lumo/code: open source; macOS, Windows, Linux; reads code, edits files, runs commands and tests; modes are read-only Plan, approve-as-it-works, or allow edits without approving each; only reads and writes inside the project folder it was started in; Ctrl+R shows session changes as unified or side-by-side diffs, comment on lines and send back; signed activity record per session, lumo verify checks it was not altered; reads AGENTS.md or CLAUDE.md, memory files, Skills, hooks, permission rules, MCP servers named Slack, Atlassian, GitHub, Sentry, Proton Mail, plugins; Zed and other Agent Client Protocol editors; headless CLI plain or JSON; lumo insights reviews recent sessions; hunting mode watches error trackers, logs, CI failures, and tickets, groups reports, alerts via Slack, email, or desktop, and can prepare a patch in a separate checkout, run tests, and open a draft GitLab merge request, never merges itself; default model Lumo 2.0 Max, or Anthropic, OpenAI, or local models via Ollama or LM Studio; requests to another provider follow that provider's data policies; Proton says: Swiss company, infrastructure in Switzerland and the EU, requests never used for training, Lumo-model requests encrypted on your computer for inference servers that keep no logs, saved sessions use zero-access encryption, optional privacy mode swaps emails, phone numbers, card numbers, API keys, and custom terms for placeholders before a request leaves the computer, then restores them, and that mode works with other providers too; plans: Free $0 limited and Lumo Code needs an API key, Basic from $9.99/mo, Plus from $19.99/mo at 2x Basic usage, Ultra from $39.99/mo at 5x Plus usage with API access and $50/month API credit, bring your own key or a Lumo API key with Ultra, Proton Visionary gets Ultra features with $5/mo API credit, Professional and Workspace Premium include $5 per user per month, extra credits from $20, included credits expire monthly, purchased credits last 12 months, Lumo Code on a Lumo key draws the same balance; API per 1M tokens: Lumo Lite $0.25 input / $0.03 cached / $1 output, Lumo Max $1.50 / $0.30 / $5; no independent coding benchmark yet for Lumo 2.0 Max; in-browser credit calculator is our estimate from Proton's list prices)",
  "See also: https://codetoolpicker.com/ai-agents-quantum-vulnerable-crypto/ (AI coding agents pick quantum-vulnerable crypto by default, OX Security blog Dec 9, 2026 by Moshe Siman Tov Bustan and Mustafa Naamnih, checked Dec 10, 2026: 30 everyday dev tasks in Claude Code across four Anthropic models, one run per task and model, 120 runs, no algorithms named in the prompts; 64 runs needed encryption and 43 of them (67%) used only classical crypto; in 42 of those 43 the agent used X25519, a sound widely recommended choice today that a big enough quantum computer could break; 56 TLS hardening runs, 17 (30%) replaced runtime defaults with an algorithm list that dropped post-quantum key exchange; modern Node.js and Go enable post-quantum key exchange by default; when the prompt said the data would be kept for years, post-quantum crypto in 18 of 20 runs (90%); without that context, 41 of 44 runs (93%) were classical-only, about 7% post-quantum; problematic runs 60 of 120 (50%); with OX.VibeSec, OX testing its own product, 5 of 120 (4.2%), a 92% relative drop, vendor claim; of 1,300 popular GitHub projects, 398 reference public-key encryption in their own code, 337 (85%) classical-only, 61 (15%) include post-quantum code, mostly foundations such as OpenSSL, Go, Node.js, Java, and .NET runtimes, the Linux kernel, and Kubernetes; 84% of tested live connections already use post-quantum key exchange, mostly provider defaults; 9,742 of 10,216 AWS load balancer and API domain TLS policies (95%) allow only classical key exchange; 85 of 112 environments (76%) had at least one internet-facing classical-only endpoint; limits: one coding agent, four Anthropic models, one run per combo, not a measure of all agents; no practical break of RSA or P-256 has been publicly demonstrated; NSA on Dec 2 urged national security system operators to speed up post-quantum migration, per OX; in-browser rules file builder, our suggestion not from OX)",
  "See also: https://codetoolpicker.com/coderabbit-per-review-pricing/ (CodeRabbit per-review Carrot credits for new customers, checked Dec 9, 2026 on coderabbit.ai/pricing, the Dec 7, 2026 blog, docs.coderabbit.ai/management/plans, and PricingSaaS Pulse Dec 8, 2026: 1 Carrot = $1 list; Essentials 1 Carrot per review up to 25 files, 5 linked repos, 3 pre-merge checks; Advanced 3 Carrots per review up to 50 files, 10 linked repos, 5 pre-merge checks, plus PR security review, Blast Radius, Attack Surface Map; Enterprise annual Carrot commitment, up to 100 files, 20 linked repos, 10 pre-merge checks; max 500 files per review; pricing table header Essentials 1 Carrot per 25 files and Advanced 3 Carrots per 50 files; our reading, not confirmed by CodeRabbit, a PR over the allowance is 1 Carrot per started 25 files on Essentials and 3 per started 50 on Advanced; every re-review counts; auto reviews pause after 5 reviewed commits by default, manual reviews still run; IDE and CLI cost the same as PR reviews; extra repos or checks are 1 Carrot per started block of 5; overage $1 per Carrot even if prepaid credits were discounted; unused Carrots do not roll over; no per-developer charge; existing seat customers keep their plan and price, old seats Essentials $30/$24, Team $60/$48, Advanced $90/$72 per dev per month monthly/annual; Team discontinued for new customers and folded into Essentials per PricingSaaS; CodeRabbit claims the v2 review harness catches 70% more cross-file bugs; Verify PR tests free in beta, otherwise about 4 to 6 Carrots; free plan and free public-repo reviews remain; our math, break-even is 24 reviews per dev per month vs annual seats and 30 vs monthly; in-browser calculator)",
  "See also: https://codetoolpicker.com/copilot-fusion-max-cost-per-task/ (Copilot Fusion Max GA, checked Dec 8, 2026: GitHub post Dec 7, 2026; Artificial Analysis Coding Agent Index v2.1 as of Dec 4, 2026, Fusion Max 60 at $4.13 a task, 7.7M tokens, 30 min, #1 of 17; Antigravity CLI Gemini 4 Neon xhigh 59 at $6.86, 13.8M, 31 min; Claude Code Fable 5.2 xhigh 58 at $15.47, 9.8M, 53 min; Devin Fusion Opus 5.5 max + GPT-6 Luna high 58 at $8.75, 12.4M, 55 min; Claude Code Opus 5.5 max 58 at $12.61, 15.9M, 66 min; Terminal-Bench 4.1 as of Dec 4, 2026, full-run cost: Fusion max 71.2% for $2.0k, Opus 5.5 max 65.8% for $4.7k, Fable 5.2 max 65.8% for $16.5k, Gemini 4 Carbon high 64.5% for $1.4k, Sonnet 5.5 max 63.9% for $7.3k; Carbon is cheaper than Fusion for 6.7 fewer points; 30% paid-plan discount on Fusion through Dec 31, 2026 applies to the Fusion row only; costs are list API prices, Copilot bills in AI credits; Oct 28 Artificial Analysis measured $5.59 vs $11.42, about half, now 67% less; effort levels Standard, High, and Max, Max up to 150+ plans; workflows Single, Cascade, and Critique; GitHub says on multi-turn conversational tasks no workflow beat the best single model; Morrow Report Dec 8 median $2.52 and 95th percentile $13.27 vs Opus 5.5 $32.57, unverified; AT&T efficiency quote is supplied by GitHub; in-browser cost calculator)",
  "See also: https://codetoolpicker.com/frontiercs-2-beat-the-paper-authors/ (FrontierCS 2, can your agent beat the paper authors, checked Dec 7, 2026 on frontier-cs.org: page banner last updated December 5, 2026, leaderboard data file UPDATED December 6, 2026; 48 tasks, 5-hour budget, one attempt, pass means beat the authors' code on every metric of the hidden workloads; GPT-6.2 Astra 32/48 at $26.29 a run, Opus 5.5 28/48 at $20.04, Gemini 4 Neon 27/48 at $26.21, GPT-6.2 Sol, Gemini 4 Argon and Gemini 4 Carbon 26/48 at $2.08, $7.73 and $9.44; cost per passed task is our arithmetic, mean times 48 divided by passes: Sol about $3.84, Astra about $39.44, about 10x; Carbon cost is an Argon-price estimate; Sonnet 5.5 cost entry second field is 39 not 48; MiniMax M4 24/48 and Step 5 12/48 have no published cost; FCI 90% intervals on the top cluster overlap; budget picker)",
  "See also: https://codetoolpicker.com/coding-agents-try-again-benchmark/ (Let agents try again, Databricks Dec 3, 2026 research on its own Codex and Claude Code setup, checked Dec 4, 2026: if checks fail, the agent is told how many passed, not which failed, and continues in the same workspace for up to 5 attempts at high reasoning; SWE-bench-Live 97 tasks, Sonnet 5 leads GPT-6 Sol by nearly 10 points on attempt 1 and GPT-6 Sol leads by about 5 on attempt 5, GPT-6 configs solve about 55 to 67% more tasks by attempt 5; older models there after contamination in some latest frontier models; Databricks Bench V2 internal 100 tasks, GPT-6 Astra starts 9 to 11 points ahead of Sonnet 5.5 and GPT-6 Sol, those three reach 95-97% by attempt 5, six agents solve 8 to 23% more tasks; headline pass rates 50% or more; chart dots are not numbered so no per-attempt percents are quoted; chart subtitle says mean of 3 runs at high reasoning; CSV example spent all 5 tries on detection while the failing check was invalid inputs; internal merged PRs per engineer ~5.3x over two years, chart indexed to Nov 2024; Databricks sells Smart Routing; retry calculator is plain worst-case arithmetic)",
  "See also: https://codetoolpicker.com/amazon-ergo-free-coding-model/ (Amazon Ergo free coding model, what it really costs, checked Dec 3, 2026 on huggingface.co/Amazon-FMR/Ergo, aws.amazon.com/products/ergo, aws.amazon.com/products/ergo/pricing, the Bedrock model card, and the coding-tools doc: released Dec 1, 2026 under the Amazon Ergo Open-Weights License, download free, run, fine-tune, modify, redistribute, commercial use subject to the license and Acceptable Use Policy, hosted-API agreement only above $20M revenue; 1.1T MoE, 55B active, MXFP4, 1M context, 128K max output; Bedrock Global cross-region $1.00 input / $3.00 output / $0.03 cache read / $1.25 cache write for 30 min per 1M tokens, US $1.10 / $3.30 / $0.033 / $1.375, same on Standard, Flex, and Batch; 400+ output tok/s, Turbo 2,200 in limited preview with pricing not announced; zero data retention on Bedrock, not used for training, IP indemnification on Bedrock; Claude Code via a LiteLLM proxy, Codex CLI and OpenCode direct, Kiro named with no setup block in the doc we read; SGLang and vLLM day one, BF16 checkpoint Amazon-FMR/Ergo-bf16, MXFP4 download 626 GB; Amazon-run DeepSWE pass@1 74.2 vs Kimi K3.1 Pro 77.9, Terminal-Bench 4.0 46.2 vs 63.3, FrontierSWE v2 31.5 vs 29.3; Amazon says first-attempt accuracy trails the strongest closed models; in-browser calculator, closed-model list prices re-read Dec 3, 2026)",
  "See also: https://codetoolpicker.com/google-ai-ultra-plan-third-party-agents/ (Gemini Ultra plan in other agents, checked Dec 2, 2026: OpenClaw v2026.12.1 published 2026-12-02T05:55:13Z ships Sign in with Google for an active Google AI Ultra plan; Pro is not listed; five models with Hydrogen default, 1,048,576 context and 65,536 output; daily pool per model reset midnight Pacific, sizes unpublished; no xhigh; plan requests $0 in OpenClaw and no silent API-key fallback; Unpaid Services data terms; OpenCode PR 67447 merged Dec 1 behind google_ai_plan, off in releases, latest release v2.4.3 on Nov 29; Pi PR 12614 still draft with provider google-ai-ultra and a per-app OAuth client; Hermes docs still API-key only; fx docs claim the same pilot for personal accounts; AI Studio still says daily quota is only inside AI Studio; no Dec 2 Google changelog post; US prices Pro $19.99, Ultra 5x $99.99, Ultra 20x $199.99)",
  "See also: https://codetoolpicker.com/cursor-is-now-grok-build/ (Cursor is now Grok Build, checked Dec 1, 2026 on grok.com/news/cursor-is-now-grok-build, grok.com/help/account-and-billing/pricing, and docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans: Nov 30 rebrand of the desktop app, Grok Build TUI as the companion terminal, Agents Window rewritten and described as 3x more responsive, new multiplayer Projects, hosted Apps, Agents SDK, and computer use; from Dec 7 tag @Build instead of @Cursor; legacy Hobby Free to Free $0, Start India Rs 649/mo to Plus $8, Pro $20 to Premium $30, Pro+ $60 to Super $100, Ultra $200 to Ultra $200, Teams Standard $40/user to Teams Premium seat $30, Teams Premium $120/user to Teams Super seat $100; new paid plans include at least 2x first-party coding usage and drop the included third-party allowance; one weekly first-party pool vs two monthly pools; switching is optional and permanent; keep-or-switch checker)",
  "See also: https://codetoolpicker.com/devin-swe-2-billing-dec-1/ (Devin SWE-2 billing starts Dec 1, checked Nov 30, 2026 on docs.devin.ai/desktop/models Self-serve and Enterprise ACU tabs: SWE-2 on self-serve Desktop and CLI is $0.50 input / $2.50 output / $0.05 cache reads per million tokens from Dec 1 to Dec 31 Pacific, then list $3 / $15 / $0.30 on Jan 1, 2027, 6x the December rate; SWE-2.1 is free through Dec 8 Pacific, then the same $0.50 / $2.50 / $0.05 through Jan 30, 2027, then list $2 / $10 / $0.20; SWE-2 Flash is free until Dec 4, 2026 18:00 UTC, then $0.10 / $0.50; Enterprise ACU has no free window for SWE-2; SWE-2.1 Ultrafast is $5 / $25 / $0.50 and not part of any offer; offers are Desktop and CLI, not Devin cloud sessions, where SWE-2.1 is a preview through Dec 22 and Teams can run 2 Free-mode cloud sessions; Cognition-reported Terminal-Bench 4.1 is 50.0 vs 24.2; in-browser cost calculator)",
  "See also: https://codetoolpicker.com/ai-coding-dev-setup/ (Best AI coding dev setup 2026, checked Nov 27, 2026 on raycast.com/pricing, the Raycast Manual billing page, raycast.com/windows and raycast.com/faq: Raycast is a free launcher with Store extensions; Pro $10/mo or $96/year with 500 AI credits, Pro+ $20/$192 with 3,000, Max $50/$480 with 7,500; one subscription covers macOS, Windows and iOS; Mac v2 needs macOS Tahoe and Apple Silicon; Windows 10 21H2+ and Windows 11; no Linux plans; official GitHub and Linear extensions; interactive plan picker; labeled Raycast affiliate link)",
  "See also: https://codetoolpicker.com/cursor-bundle-alternatives/ (Cursor bundle vs Claude Code vs Copilot)",
  "See also: https://codetoolpicker.com/cursor-vs-copilot/ (Cursor vs GitHub Copilot)",
  "See also: https://codetoolpicker.com/switch-from-copilot-to-cursor/ (switch from Copilot to Cursor without losing your setup)",
  "See also: https://codetoolpicker.com/lovable-vs-bolt/ (Lovable vs Bolt.new)",
  "See also: https://codetoolpicker.com/devin-vs-windsurf/ (Devin vs Windsurf, re-checked Nov 26, 2026: Cognition acquired Windsurf July 14, 2025 and renamed it Devin Desktop June 2, 2026; one price list, Teams a flat $80/month in shared credits for up to 100 members since Nov 18 (no $40 seat fee); IDE vs Devin Cloud; Nov 12 Teams admin changes; SWE-2 free-until conflict with docs; Devin Apps launched Nov 13)",
  "See also: https://codetoolpicker.com/cursor-vs-windsurf/ (Cursor vs Windsurf, now Devin Desktop)",
  "See also: https://codetoolpicker.com/claude-code-vs-cursor/ (Claude Code vs Cursor)",
  "See also: https://codetoolpicker.com/copilot-vs-claude-code/ (GitHub Copilot vs Claude Code: $10 credits vs $20 five-hour limits, teams of 5)",
  "See also: https://codetoolpicker.com/claude-code-vs-codex/ (Claude Code vs OpenAI Codex, with 30 days of status-page incident data)",
  "See also: https://codetoolpicker.com/cursor-vs-antigravity/ (Cursor vs Google Antigravity, with what switching actually costs)",
  "See also: https://codetoolpicker.com/gemini-cli-vs-claude-code/ (Gemini CLI vs Claude Code: Gemini CLI is now API-key and Code Assist only for individuals; Claude Pro $20; Antigravity CLI and Codex three-way note)",
  "See also: https://codetoolpicker.com/usage-limits-compared/ (usage limits compared: five-hour windows, weekly pools, monthly credits and daily quotas across Claude Code, Codex, Cursor, Copilot, Gemini CLI and Antigravity; what happens at the limit; estimated cost per task at API prices)",
  "See also: https://codetoolpicker.com/codex-vs-cursor/ (OpenAI Codex vs Cursor: GPT-6.1 Sol in ChatGPT Plus $20 vs Cursor Plus $8 Grok-only; Cursor lists no GPT-6 models; the Codex extension runs inside Cursor; teams of 5; estimated cost per task by route)",
  "See also: https://codetoolpicker.com/free-ai-coding-tools/ (free AI coding tools: every free plan checked Oct 27, 2026, the catch on each, who trains on free-tier code, cheapest upgrades, and Antigravity Free losing Claude Sonnet/Opus 4.6 on Nov 30, 2026, date re-checked Nov 22, 2026)",
  "See also: https://codetoolpicker.com/claude-code-alternatives/ (Claude Code alternatives checked Oct 28, 2026: which tools still give you Claude Opus 5.5 and Sonnet 5.5 and at what price, Copilot Pro $10 with Sonnet 5.5, Google AI Pro $19.99 and Kiro Pro $20 with Opus 5.5, Codex Plus $20 without Claude, open-source BYOK agents, tools that reuse your Claude plan limits, and teams of 5)",
  "See also: https://codetoolpicker.com/codex-usage-limits/ (Codex usage limits explained, checked Nov 13, 2026: Codex did not go unlimited; the Nov 12 banked reset is a one-time refill you redeem once an allowance is below 80%; Plus has 5-hour plus weekly limits, Pro weekly only (10x/20x/50x Plus per OpenAI Codex lead Tibo Sottiaux); starting in December ChatGPT and Codex share one token-based allowance on Plus, Pro and Business, Instant chat excluded, exact date unpublished; tips to stretch limits; vs Claude Code and Copilot)",
  "See also: https://codetoolpicker.com/terminal-bench-4-1-cost-per-point/ (Terminal-Bench 4.1 score per dollar, checked Nov 27, 2026 on the official tbench.ai leaderboard: Copilot Fusion (max) 71.2% for a $2.0k full run; Claude Code with Opus 5.5 (max) 65.8% for $4.7k and Fable 5.2 (max) 65.8% for $16.5k; Gemini 4 Carbon (high) 64.5% for $1.4k; Codex with GPT-6.2 Sol (max) 61.5% for $0.3k, about $4.88 per point vs about $251 for Fable 5.2; only Sol, Carbon and Fusion are on the value frontier among agents at 50% or better; costs are full-run totals across 66 tasks, rounded to $0.1k; SWE-2.1 self-reports 50.0 and is not on the board, free in Devin Desktop and CLI through Dec 8; Copilot Fusion usage 30% off through Dec 31; interactive score and budget finder)",
  "See also: https://codetoolpicker.com/gpt-6-2-limits-40-percent-faster/ (GPT-6.2 limits now hit 40% faster, checked Nov 26, 2026: OpenAI Codex lead Tibo Sottiaux posted Nov 25, 2026 at 9:50 PM ET that a billing mistake at the GPT-6.2 launch discounted Astra and Sol usage for most users; compared to the prior week you reach limits 40% faster on GPT-6.2 Astra and 25% faster on GPT-6.2 Sol; other models unaffected; no charge for past usage; one banked reset for everyone on Go, Plus, Pro and Business, online Nov 26 at 2:26 AM ET; pricing page estimates unchanged at 6-50 Astra and 17-180 Sol local messages per 5 hours on Plus; December shared ChatGPT and Codex token allowance is a separate change; calculator for messages per window now and the Astra/Sol mix that wins it back)",
  "See also: https://codetoolpicker.com/codex-usage-correction-gpt-6-2/ (Codex limits hitting sooner? The GPT-6.2 usage fix, checked Nov 25, 2026: an OpenAI email posted by users says some GPT-6.2 Astra and Sol requests, including Ultrafast, used less allowance than intended and that this is corrected, so limits may hit sooner; subscription price unchanged; pricing page still estimates 6-50 Astra and 17-180 Sol local messages per 5 hours on Plus and Standard Business; Fast still 2x and Ultrafast still 6x on included GPT-6.2 usage; OpenAI has not published how much changed; changelog latest entry still Codex CLI 0.172.0 on Nov 24; in-browser pace estimator)",
  "See also: https://codetoolpicker.com/copilot-cli-vs-claude-code-vs-codex-cli/ (Same model, different harness: Copilot CLI vs Claude Code vs Codex CLI, checked Nov 24, 2026: GitHub's Copilot benchmarks site added a Harnesses view on Nov 17 comparing Copilot CLI with Claude Code (Claude models) and Codex CLI (OpenAI models) on the same model at medium effort across DeepSWE 1.1, Terminal-Bench 4.0 and Terminal-Bench-Science 0.1; in 20 of 21 pairs resolution differed by 4 points or less; Copilot CLI cost 7% to 21% more per task than Claude Code in 6 of 9 Claude pairs (e.g. DeepSWE Sonnet 5.5 $0.40 vs $0.37) but less than Codex CLI in 11 of 12 GPT pairs (2% to 55%); Opus 5.5 on DeepSWE 72.0% vs 69.0% at $1.65 each; GPT-6 Luna DeepSWE 49.4% vs 36.6% at 47% higher cost; Codex CLI costs are GitHub estimates from OpenAI API prices; vendor-run, provisional; cost calculator with Copilot credit coverage)",
  "See also: https://codetoolpicker.com/chatgpt-business-1-seat-codex/ (ChatGPT Business with 1 seat for Codex, checked Nov 23, 2026: OpenAI's Business overview, sign-up and billing help pages now say a new workspace can start with 1 paid Standard or Premium seat, but the single-seat article says availability is limited and the pricing pages still say 2+ users; Standard $25/mo or $20 yearly gets the same Codex 5-hour estimates as Plus ($20); Premium $125/mo or $100 yearly is 5x Standard with no 5-hour limit (Oct 29 doubling, no new figure); Pro 100 is $100 and 10x Plus per Tibo; API credits $20 Standard / $100 Premium per seat, not usable for Codex; seat cuts apply next term with no automatic refund; plan picker)",
  "See also: https://codetoolpicker.com/gemini-subscription-dec-2/ (Gemini subscription on Dec 2: what\'s confirmed vs rumored, checked Nov 22, 2026: on Nov 20 at 1:00 AM ET Logan Kilpatrick replied \"December 2nd we take the first step\" after Kun Chen asked Google to allow Gemini subscriptions in any harness; he did not name Claude Code, Codex, Cursor or any plan; Antigravity FAQ still treats a consumer login in third-party tools as a terms violation; Neon already runs in Antigravity on paid Google AI Pro $19.99 and Ultra, Copilot Pro+ and up, Cursor Premium and up from prepaid credit, and the paid Gemini API at $3/$0.15/$15; Carbon and Argon still rise from $2/$10 to $4/$20 on Dec 1, a separate confirmed date; wait-or-switch picker and API cost calculator)",
  "See also: https://codetoolpicker.com/gemini-4-neon-vs-opus-5-5-vs-gpt-6-2-astra/ (Gemini 4 Neon vs Claude Opus 5.5 vs GPT-6.2 Astra, cost per coding task, checked Nov 20, 2026: Neon released Nov 18 at $3/$0.15/$15 per 1M tokens (Opus 5.5 $4/$20, Astra $8/$40); Artificial Analysis Coding Agent Index v2.1: Antigravity CLI + Neon xhigh 59 at $6.86 and 30.5 min a task, Claude Code + Opus 5.5 max 58 at $12.61, Fable 5.2 high 58 at $7.51, Codex + Astra max 53 at $5.12 and xhigh 53 at $3.20; Neon uses about 3x Astra's tokens; in Antigravity on paid Google AI Pro $19.99 and Ultra (512K context), Copilot Pro+ and up, Cursor Premium+ via prepaid credit; cheaper per token than Carbon from Dec 1; cost calculator and picker)",
  "See also: https://codetoolpicker.com/mai-code-2-vs-code-2-flash/ (MAI Code 2 vs Code 2 Flash in GitHub Copilot, checked Nov 19, 2026: launched Nov 17; Copilot per 1M tokens MAI Code 2 $0.50/$0.025/$2.50 and Flash $0.05/$0.005/$0.25 at a 50% promo until May 17, 2027, then $1/$0.05/$5 and $0.10/$0.01/$0.50; Code 2 on Pro, Pro+, Max, Business, Enterprise; Flash also Free and Student (auto model selection only); legacy annual multipliers 1x and 0.33x; Microsoft says not yet tuned for very long-horizon agent work; Flash in limited Foundry preview; credits calculator)",
  "See also: https://codetoolpicker.com/gpt-6-2-astra-vs-sol/ (GPT-6.2 Astra vs Sol for coding, checked Nov 18, 2026: launched Nov 17 in ChatGPT Work, Codex and the API, not regular Chat; Plus estimates 6-50 Astra vs 17-180 Sol local messages per 5 hours; API Astra $8/$0.40/$40, Sol $2/$0.10/$10 per million tokens; Copilot Pro+, Max, Business, Enterprise at list price; not in Cursor, which lists no GPT-6 models; no GPT-6.2 Luna)",
  "See also: https://codetoolpicker.com/tokeneconomizer-claude-code-codex/ (TokenEconomizer for Claude Code and Codex, checked Nov 17, 2026: free MIT plugin from UC Berkeley and Microsoft Research; tool pruning and a loop guard on by default; 18.4-30.9% lower mean cost per task in the researchers' SWE-Bench tests, less on web dev and new repos; tested on Claude Code 2.1.300-2.1.310, Codex 0.153.1-0.164.0, Copilot CLI 1.0.83-1.0.102 while current releases are 2.1.326, 0.169.0, 1.0.112; subscriptions save no dollars but stretch limits; savings calculator)",
  "See also: https://codetoolpicker.com/gemini-4-carbon-vs-hydrogen/ (Gemini 4 Carbon vs Hydrogen for coding, checked Nov 16, 2026: Hydrogen $1.50/$7.50 per million tokens with an API free tier, for everyday coding; Carbon and Argon $2/$10 through Nov 30, then $4/$20 from Dec 1, the same per-token price as Claude Opus 5.5; Carbon in Antigravity on Google AI Ultra at launch (paid Pro too as of Nov 26), Hydrogen on every plan as of Nov 26; Copilot Carbon on Pro+ and up, Hydrogen on Pro and up; Cursor Premium and up via prepaid credit; Copilot retires Argon and Gemini 3.8 Flash Dec 14 (replacements Carbon and Hydrogen); cost-per-task calculator)",
  "See also: https://codetoolpicker.com/claude-code-down-backup/ (Claude Code is down? Your backup plan, checked Nov 15, 2026: two Nov 13 incidents, logins 4:58-6:58 AM ET and API plus Claude Code 8:09-10:38 AM ET, root cause unpublished; how to check status.claude.com; local vs outage; backups ranked by switch speed: Codex, Cursor, Copilot, Devin Desktop, Antigravity/Gemini CLI, Aider with a non-Anthropic key; keep AGENTS.md and a second CLI ready)",
  "See also: https://codetoolpicker.com/claude-code-secrets-check/ (Claude Code secrets check: \"don't ask again\" can save passwords and tokens in .claude/settings.local.json (checked Nov 12, 2026); Apiiro found 1,122 of 104,185 public GitHub copies with secrets (1,379 distinct; 215 files missed by gitleaks and TruffleHog); Claude Code only adds the file to your global git excludes, not the repo .gitignore; free in-browser checker, 4 git commands, rotate first; no fix shipped as of Nov 12)",
  "See also: https://codetoolpicker.com/claude-fable-5-2-vs-opus-5-5/ (Claude Fable 5.2 vs Opus 5.5 in Claude Code, checked Nov 11, 2026: Fable 5.2 is $8/$40 per million vs Opus 5.5 $4/$20, cache reads $0.20 on both; Claude Pro gets Fable included only until Nov 16, 2026 11:59 PM PT, then usage credits; Max and Ultra include it up to 50% of weekly limits plus 1 to 3 resets; needs Claude Code 2.1.321+; keep Opus as default, use Fable for root-cause hunts, outages, architecture and big migrations; switching mid-session loses the cache; Copilot Pro+ and Cursor bill it at list price)",
  "See also: https://codetoolpicker.com/jetbrains-air-subscriptions/ (JetBrains Air: which AI subscription to bring, checked Nov 10, 2026: since Nov 3 GitHub Copilot runs in Air on your Copilot plan, locally and in Air Teams cloud tasks (business customers only); Copilot Pro $10 is 1,500 credits, about $15 of usage, vs JetBrains AI Pro $10 at 10 credits ($10); ChatGPT Plus/Pro/team plans work for Codex; Claude plans only work in the terminal tab, the Claude Agent chat needs JetBrains AI or an API key; Cursor needs a paid plan; Air cannot show or cap Copilot usage; Junie Lite free for a limited time)",
  "See also: https://codetoolpicker.com/cursor-live-apps-vs-lovable-bolt/ (Cursor Live Apps vs Lovable vs Bolt, checked Nov 9, 2026: Cursor cloud agents can build, host and share web apps with Postgres and Cursor sign-in since Nov 5; needs Premium $30+ (not Plus $8); deploys existing GitHub repos; hosting limits, prices and custom domains not published; Lovable Pro and Bolt Pro $25, Bolt $18/mo annual; use Live Apps for internal tools if you already pay for Cursor, Lovable or Bolt for customer-facing apps)",
  "See also: https://codetoolpicker.com/swe-2-flash-vs-swe-2/ (SWE-2 Flash vs SWE-2, checked Nov 6, 2026: Cognition's Nov 4 model for Devin Desktop and CLI, not Devin Cloud; free until Dec 4, 2026 18:00 UTC, then $0.10/$0.01/$0.125/$0.50 per million input, cache read, cache write, and output; SWE-2 free on self-serve Desktop/CLI through Nov 30, then $3/$15/$0.30; Medium on Free, High and Max need a paid plan; medium-task estimate about $0.04 vs about $1.23; blog says 3x speed and one-fifth the price, speed demo is a simulated 200 vs 60 tok/s replay, self-serve list rates are one-thirtieth)",
  "See also: https://codetoolpicker.com/claude-max-vs-ultra/ (Claude Max vs Ultra, checked Nov 4, 2026: Ultra $200 is 10x Pro per week with no five-hour limit for verified accounts vs Max $100 at 5x Pro every five hours and every week; the $100/$200 monthly API credits do not work in Claude Code; which limit you hit decides the plan; what going from $100 to $200 buys in Codex, Cursor, Google Antigravity, Kiro, Copilot and Devin)",
  "See also: https://codetoolpicker.com/jules-alternatives/ (Jules alternatives, checked Nov 3, 2026: Google Jules is read-only after Nov 11, 2026 and shuts down Dec 31; what to export; Antigravity has no Google-hosted cloud runs yet and no separate task pool; hosted background agents compared: Copilot Pro $10, Codex on ChatGPT Plus $20, Claude Code cloud sessions on Claude Pro $20, Cursor Cloud Agents from Premium $30, Devin Pro $20; Cursor Agent SDK GA)",
  "See also: https://codetoolpicker.com/chatgpt-pro-codex-limits/ (ChatGPT Pro Codex limits, checked Oct 30, 2026: OpenAI canceled the planned Pro 200 cut on Oct 29 and doubled Work and Codex usage on Pro 100 and Pro 500; 20x to 10x multiples were never official; Pro gets $100/$200/$500 a month in API credits and Business $20/$100 per seat up to $500, which do not add signed-in Codex usage; what to do now and cheaper options)",
  "See also: https://codetoolpicker.com/ai-coding-cost-per-task/ (what one AI coding task really costs, checked Oct 29, 2026: Artificial Analysis Coding Agent Index costs per hard task at API prices, Claude Code with Opus 5.5 $11.42, Sonnet 5.5 $13.30, Antigravity CLI with Gemini 4 Argon $11.73, Codex with GPT-6 Astra $7.04 and GPT-6.1 Sol $1.50; why everyday tasks cost $0.10 to $1.40; how to cut cost per task)",
  "See also: https://codetoolpicker.com/advertise/ (sponsor packages and the editorial policy)",
  "",
  "Note: Windsurf was renamed Devin Desktop by Cognition on 2026-06-02 (same IDE, plans, and pricing); windsurf.com redirects to devin.ai.",
];
for (const t of tools) {
  lines.push("", `## ${t.name}`,
    `- tagline: ${t.tagline}`, `- category: ${t.category}`, `- formFactor: ${t.formFactor}`,
    `- models: ${t.models}`, `- bestFor: ${t.bestFor}`,
    `- strengths: ${JSON.stringify(t.strengths)}`, `- limits: ${JSON.stringify(t.limits)}`,
    `- website: ${t.website}`);
  if (t.affiliateUrl) lines.push(`- affiliate / referral CTA (disclosed on site): ${t.affiliateUrl}`);
  lines.push(`- pricing source: ${t.pricingUrl}`);
  for (const p of t.plans) lines.push(`- plan ${p.name}: ${p.price == null ? "see vendor" : `$${p.price}/mo`}: ${p.note}`);
  const pr = P[t.id];
  if (pr) {
    lines.push(`- best for (badge): ${pr.bestBadge}`);
    for (const pl of pr.plans) lines.push(`- price ${pl.name}: monthly ${fmtMonth(pl)}; annual ${fmtYear(pl)}${pl.note ? `; ${pl.note}` : ""}`);
    for (const [n, w] of pr.guide) lines.push(`- which plan: ${n}: ${w}`);
    lines.push(`- not included: ${pr.extraCost}`);
    lines.push(`- skip it if: ${pr.skipIf}`);
  }
}
lines.push("", "## Ship your app: the rest of the stack (prices checked 2026-10-20)");
for (const g of window.STACK) {
  lines.push(`### ${g.group}: ${g.why}`);
  for (const it of g.items) lines.push(`- ${window.LINKS[it.id].name} (${window.LINKS[it.id].url}): ${it.fit}. ${it.price}`);
  if (g.note) lines.push(`- Note: ${g.note}`);
}
lines.push("", "## Pricing change log");
for (const e of window.PRICE_LOG) lines.push(`- ${e.date}: ${e.text} (source: ${e.src})`);
fs.writeFileSync(path.join(root, "llms-full.txt"), lines.join("\n") + "\n");
function ensureIcons(rootDir) {
  const tags = [
    '<link rel="icon" href="/favicon-48x48.png" sizes="48x48" type="image/png" />',
    '<link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png" />',
    '<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="icon" href="/favicon.ico" sizes="48x48" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/site.webmanifest" />',
  ];
  const block = "  " + tags.join("\n  ") + "\n";
  let updated = 0;
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (name === ".git" || name === "node_modules") continue;
      const pth = path.join(dir, name);
      const st = fs.statSync(pth);
      if (st.isDirectory()) walk(pth);
      else if (name.endsWith(".html")) {
        let html = fs.readFileSync(pth, "utf8");
        const orig = html;
        // Rebuild on every run so new pages picked up by prerender get the same tags.
        const linkRe = /\n?[ \t]*<link rel="(?:icon|apple-touch-icon|shortcut icon|manifest)"[^>]*>[ \t]*/gi;
        html = html.replace(linkRe, "");
        if (/[ \t]*<meta name="theme-color"/i.test(html)) {
          html = html.replace(/[ \t]*<meta name="theme-color"/i, block + '  <meta name="theme-color"');
        } else if (/[ \t]*<link rel="stylesheet"/i.test(html)) {
          html = html.replace(/[ \t]*<link rel="stylesheet"/i, block + '  <link rel="stylesheet"');
        } else if (/<\/head>/i.test(html)) {
          html = html.replace(/<\/head>/i, block + "</head>");
        } else {
          throw new Error(`ensureIcons: no insertion point in ${path.relative(rootDir, pth)}`);
        }
        if (html !== orig) {
          fs.writeFileSync(pth, html);
          updated++;
        }
      }
    }
  };
  walk(rootDir);
  return updated;
}

// "Prices verified" stamps: every <span data-pricing-checked>...</span> on any page shows window.PRICING_CHECKED.
// Only bump PRICING_CHECKED in data.js after a real recheck of every plan on the official pages.
function stampChecked(rootDir) {
  const [y, m, d] = window.PRICING_CHECKED.split("-").map(Number);
  const label = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  let count = 0;
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (name === ".git" || name === "node_modules") continue;
      const pth = path.join(dir, name);
      if (fs.statSync(pth).isDirectory()) walk(pth);
      else if (name.endsWith(".html")) {
        const html = fs.readFileSync(pth, "utf8");
        const out = html.replace(/<span data-pricing-checked>[^<]*<\/span>/g, () => (count++, `<span data-pricing-checked>${label}</span>`));
        if (out !== html) fs.writeFileSync(pth, out);
      }
    }
  };
  walk(rootDir);
  return { label, count };
}
const stamped = stampChecked(root);
console.log(`pricing-checked stamp ${stamped.label} on ${stamped.count} spots`);
const n = require(path.join(__dirname, "funnels.js"))(root);
const iconsUpdated = ensureIcons(root);
console.log(`funnels wired on ${n} pages`);
console.log(`icon tags updated on ${iconsUpdated} pages`);
console.log(`prerendered ${tools.length} tools, checked ${checked}`);
// Last step: TL;DR cards, jump chips, accordions on every guide page (see scripts/enhance.js).
require(path.join(__dirname, "enhance.js")).run();

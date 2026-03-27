# DESIGN.md — MCPBridge Visual Brief

## 1. HERO

**Headline:** Plug Any SaaS Into the Agent Economy  
**Subheadline:** MCPBridge is the adapter layer that lets AI agents call real SaaS actions — create a Notion page, send a Slack message, close a HubSpot deal — through a single MCP-compliant interface.  
**Primary CTA:** Browse Adapters →

---

## 2. FEATURES

| Icon (lucide-react) | Feature | Description |
|---|---|---|
| `Plug` | Drop-in Adapters | One-click connectors for Notion, Slack, Salesforce, Linear, HubSpot — no glue code needed. |
| `Terminal` | MCP Playground | Pick an adapter, inspect its MCP tool schema, and run a live test call right in the browser. |
| `Zap` | Auto-Generated Tool Schemas | Every adapter ships with typed input/output schemas so agents know exactly what to call. |
| `ShieldCheck` | OAuth-Safe Auth | Credentials stay in your environment. MCPBridge never stores secrets — adapters run in your stack. |

---

## 3. VISUAL

- **Primary hex:** `#6EE7B7` (emerald-300 — terminal green feel)  
- **Accent hex:** `#818CF8` (indigo-400 — cool, electric)  
- **Background:** `#0A0A0F` (near-black, deeper than gray-900)  
- **Surface:** `#12121A` (card backgrounds)  
- **Border:** `#1E1E2E` (subtle contrast)  
- **Text primary:** `#F8FAFC`  
- **Text muted:** `#6B7280`  
- **Mode:** Dark-first (only dark mode)  
- **Font:** System sans for UI, `font-mono` (JetBrains Mono / Fira Code fallback) for JSON/tool schemas

---

## 4. EMPTY STATE

When no adapter is selected in the Playground:

> **Center of screen, soft glow behind icon**  
> Icon: `TerminalSquare` (lucide) at 48px, color `#6EE7B7` at 40% opacity  
> Headline: `"Pick an adapter to get started"`  
> Body: `"Select any SaaS from the directory above. You'll see the MCP tools it exposes — and you can test a call right here."`  
> CTA: Ghost button — `"Browse Adapters ↑"`

Not a blank screen. The terminal-style box has a faint grid pattern and a blinking cursor element to convey "ready and waiting".

---

## 5. DEMO DATA — Pre-loaded Adapters

### Notion
- **Tagline:** Docs, databases, and pages for agents
- **Tool count:** 4 tools
- **Tools:** `create_page`, `search_pages`, `update_page`, `get_database`
- **Status:** Live

### Slack
- **Tagline:** Send messages and read channels programmatically
- **Tool count:** 3 tools
- **Tools:** `send_message`, `list_channels`, `get_thread`
- **Status:** Live

### Salesforce
- **Tagline:** CRM operations — leads, contacts, deals
- **Tool count:** 5 tools
- **Tools:** `create_lead`, `get_contact`, `update_opportunity`, `search_accounts`, `create_task`
- **Status:** Live

### Linear
- **Tagline:** Issue tracking for engineering teams
- **Tool count:** 4 tools
- **Tools:** `create_issue`, `list_issues`, `update_issue`, `get_project`
- **Status:** Live

### HubSpot
- **Tagline:** Marketing, sales, and CRM in one
- **Tool count:** 3 tools
- **Tools:** `create_contact`, `get_deal`, `send_email`
- **Status:** Live

---

## 6. TONE

**Adjectives:** Precise · Terminal · Sharp · Dark · Developer-native · Minimal · Electric · No-fluff

**Vibe references:** Linear dashboard × Vercel deploy log × Railway terminal × shadcn/ui component library

**Anti-vibe:** Bubbly · Colorful gradients everywhere · Marketing-speak · Consumer app rounded-ness

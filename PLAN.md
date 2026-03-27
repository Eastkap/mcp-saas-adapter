# PLAN.md — MCPBridge Implementation Plan

## Stack
- **Next.js 15** (App Router)
- **Tailwind v4** (CSS variables approach)
- **shadcn/ui** (Button, Card, Badge, Input, Tabs, Separator)
- **TypeScript**
- **lucide-react** (icons)

---

## File Structure

```
app/
  layout.tsx          — root layout, class="dark", font setup
  page.tsx            — main landing page (Hero + Adapter Directory + Playground)
  blog/
    page.tsx          — blog post page rendering BLOG.md content
components/
  AdapterCard.tsx     — shadcn Card showing adapter info + Connect button
  AdapterDirectory.tsx — grid of AdapterCard components
  McpPlayground.tsx   — interactive tool explorer (client component)
  ToolCard.tsx        — shows a single MCP tool schema
  Hero.tsx            — full-width hero section
  Footer.tsx          — footer with links
lib/
  adapters.ts         — adapter data (5 adapters, tools, mock responses)
```

---

## Section Specs

### HERO (`app/page.tsx` top section)
- Full viewport height (`min-h-screen`)
- Background: `#0A0A0F` with subtle dot-grid via CSS
- Centered content: headline → subheadline → CTA button
- Headline: `"Plug Any SaaS Into the Agent Economy"` — large, white, `text-5xl font-bold`
- Subheadline: one sentence, `text-muted-foreground text-xl`
- CTA: shadcn `<Button size="lg">Browse Adapters →</Button>` (scrolls to directory)
- Terminal-style badge above headline: `<Badge variant="outline">MCP Protocol v1.0</Badge>`

### ADAPTER DIRECTORY
- `py-16 max-w-6xl mx-auto px-4`
- Section title: `"Adapter Directory"` + description
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`
- Each AdapterCard:
  - shadcn `<Card>` with dark surface
  - Adapter icon (use first letter styled or lucide icon)
  - Adapter name + tool count `<Badge>`
  - One-sentence tagline
  - `<Button variant="outline">Connect →</Button>` (onClick sets active adapter in Playground)

### MCP PLAYGROUND
- `py-16 max-w-6xl mx-auto px-4`
- `"use client"` component
- Two-panel layout: left = tool list, right = mock response
- Empty state: centered TerminalSquare icon + invite copy
- When adapter selected:
  - Left panel: list of tools as `<Card>` items — name in `font-mono`, description, `<Button size="sm">Test</Button>`
  - Right panel: JSON response in `<pre className="font-mono">` block, styled like a terminal
- State: `activeAdapter`, `activeToolResponse`

### BLOG PAGE (`app/blog/page.tsx`)
- Renders BLOG.md content as JSX (hardcoded HTML conversion)
- `max-w-3xl mx-auto py-16 px-4`
- Typography: prose-style, `font-mono` for code blocks
- Code blocks: dark terminal style with syntax

### FOOTER
- `MCPBridge` + tagline
- `"Made by Jacobo with love ❤️"`
- Link to `/blog`
- Dark, minimal, `border-t`

---

## Data Layer (`lib/adapters.ts`)

```typescript
interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  mockResponse: Record<string, unknown>;
}

interface Adapter {
  id: string;
  name: string;
  tagline: string;
  icon: string; // lucide icon name
  tools: McpTool[];
}
```

5 adapters pre-loaded: Notion (4 tools), Slack (3), Salesforce (5), Linear (4), HubSpot (3).

Each tool has a realistic `mockResponse` JSON blob.

---

## Design Tokens (via Tailwind CSS vars in globals.css)

```css
--background: 10 10 15;       /* #0A0A0F */
--card: 18 18 26;              /* #12121A */
--border: 30 30 46;            /* #1E1E2E */
--primary: 110 231 183;        /* #6EE7B7 emerald */
--accent: 129 140 248;         /* #818CF8 indigo */
```

---

## Build Order

1. `lib/adapters.ts` — all data
2. `app/layout.tsx` — dark mode, fonts
3. `app/globals.css` — design tokens
4. `components/Hero.tsx`
5. `components/AdapterCard.tsx` + `AdapterDirectory.tsx`
6. `components/McpPlayground.tsx` + `ToolCard.tsx`
7. `components/Footer.tsx`
8. `app/page.tsx` — assembles all sections
9. `app/blog/page.tsx`
10. Build verification + fix loop

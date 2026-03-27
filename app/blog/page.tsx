import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Plug } from "lucide-react";

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-border/30 bg-card/20">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            MCPBridge
          </Link>
          <div className="flex items-center gap-2">
            <Plug className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-muted-foreground">blog</span>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 py-16">
        {/* Meta */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {["webdev", "javascript", "typescript", "ai", "mcp"].map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-mono">
                #{tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            How I Built an MCP Adapter Layer for SaaS in One Night
          </h1>
          <p className="text-muted-foreground text-sm">
            AI agents can reason about anything — but they can&apos;t DO anything without the right connectors.
          </p>
          <Separator className="mt-6 opacity-30" />
        </div>

        {/* Body */}
        <div className="prose-custom space-y-6 text-[0.95rem] leading-relaxed text-foreground/90">

          <p>
            I&apos;ve been thinking about a problem for a while: AI agents are getting smarter every week, but they still can&apos;t do much.
          </p>

          <p>
            Not because they lack reasoning ability — Claude and GPT-4 are genuinely impressive at understanding intent. The bottleneck is{" "}
            <strong className="text-foreground">execution</strong>. They can plan a sequence of CRM updates, but they can&apos;t actually touch Salesforce. They can describe the perfect Notion page structure, but they can&apos;t create it. They live in a reasoning layer that floats above the tools people actually use.
          </p>

          <p>
            Zapier solved this for humans ten years ago. You could hook Gmail to Slack, Salesforce to HubSpot, all through a no-code interface. But Zapier was designed for human-triggered workflows. It wasn&apos;t designed for an agent that needs to decide, at runtime, which tool to call and with what parameters.
          </p>

          <p>That&apos;s the gap I wanted to close.</p>

          <h2 className="text-xl font-bold text-foreground mt-10 mb-4">The Core Insight</h2>

          <p>
            MCP (Model Context Protocol) is Anthropic&apos;s open standard for giving AI agents access to tools. You define a tool with a name, a description, and an input schema — and the agent can call it. The problem is: someone has to write those tools.
          </p>

          <p>
            Most teams end up with bespoke integrations for each SaaS they need. Notion gets its own tool file. Slack gets another. Salesforce requires OAuth dance, field mapping, and a lot of <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">any</code> casts. It&apos;s boring, repetitive work that shouldn&apos;t exist.
          </p>

          <p>
            The insight for MCPBridge was:{" "}
            <strong className="text-foreground">what if the adapter pattern from backend engineering was applied to MCP tools?</strong>
          </p>

          <h2 className="text-xl font-bold text-foreground mt-10 mb-4">The MCP Tool Schema Structure</h2>

          <p>Here&apos;s what a Notion adapter looks like under the hood:</p>

          <pre className="font-mono text-xs leading-relaxed bg-card border border-border/50 rounded-lg p-5 overflow-auto text-foreground/85">
{`export const notionAdapter = {
  id: "notion",
  name: "Notion",
  tools: [
    {
      name: "create_page",
      description: "Create a new Notion page in a specified parent page or database",
      inputSchema: {
        type: "object",
        properties: {
          parent_id: {
            type: "string",
            description: "The ID of the parent page or database"
          },
          title: {
            type: "string",
            description: "The title of the new page"
          },
          content: {
            type: "string",
            description: "Optional markdown content for the page body"
          }
        },
        required: ["parent_id", "title"]
      }
    }
  ]
};`}
          </pre>

          <p>
            That shape — <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">name</code>, <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">description</code>, <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">inputSchema</code> — is exactly what the MCP spec expects. The adapter just needs to implement an <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">execute(toolName, params)</code> method, and you&apos;re done.
          </p>

          <p>For the playground demo, a test call against <code className="font-mono text-primary/80 bg-muted/40 px-1.5 py-0.5 rounded text-sm">create_page</code> returns something like:</p>

          <pre className="font-mono text-xs leading-relaxed bg-card border border-border/50 rounded-lg p-5 overflow-auto text-foreground/85">
{`{
  "id": "page_abc123",
  "url": "https://notion.so/My-New-Page-abc123",
  "created_time": "2025-01-15T03:22:00Z",
  "parent": { "type": "database_id", "database_id": "db_xyz789" }
}`}
          </pre>

          <h2 className="text-xl font-bold text-foreground mt-10 mb-4">What Surprised Me</h2>

          <p>
            I expected the hard part to be the API integrations. It wasn&apos;t — most modern SaaS APIs are actually pretty clean.
          </p>

          <p>
            The hard part was <strong className="text-foreground">schema design</strong>. Agents are sensitive to description quality. If you describe a tool vaguely, the agent either doesn&apos;t use it or uses it wrong. Writing tight, precise descriptions for each tool — descriptions that tell the agent <em>when</em> to use something, not just <em>what</em> it does — took longer than the actual code.
          </p>

          <p>
            The second surprise: the playground was the most valuable part of the product. Being able to pick an adapter, see the exact tool schema the agent would receive, and run a mock call — that removes so much uncertainty. Developers don&apos;t have to guess what the agent is seeing. They can see it.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-10 mb-4">What I&apos;d Do Next</h2>

          <ol className="space-y-3 list-none pl-0">
            {[
              { n: "01", text: "Real execution — right now the playground runs mock calls. The next version would route real API calls through a server-side handler with OAuth token storage." },
              { n: "02", text: "Schema validator — let developers paste an OpenAPI spec and auto-generate the MCP adapter from it. That alone would cover 80% of SaaS APIs." },
              { n: "03", text: "Adapter registry — a community-maintained index of adapters, like npm for MCP tools. Publish once, install everywhere." },
            ].map((item) => (
              <li key={item.n} className="flex gap-4">
                <span className="font-mono text-xs text-primary/60 flex-shrink-0 mt-1">{item.n}</span>
                <span className="text-muted-foreground text-sm leading-relaxed">{item.text}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8">
            The agent economy is coming. The missing piece isn&apos;t better models — it&apos;s better connectors. MCPBridge is my attempt at that connector layer.
          </p>

          <div className="mt-10 p-5 border border-primary/20 bg-primary/5 rounded-lg">
            <p className="text-sm font-semibold mb-2">Try it live</p>
            <a
              href="https://mcp-bridge.limed.tech"
              className="font-mono text-primary text-sm hover:underline"
            >
              mcp-bridge.limed.tech →
            </a>
            <p className="text-xs text-muted-foreground mt-2">
              If you&apos;re building agents and hitting the SaaS integration wall, I&apos;d love to hear from you.
            </p>
          </div>

          <p className="text-muted-foreground text-sm mt-8">— Jacobo</p>
        </div>
      </article>

      {/* Footer */}
      <div className="border-t border-border/30 max-w-3xl mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="outline" size="sm" className="font-mono text-xs">
            <ArrowLeft className="w-3 h-3 mr-2" />
            Back to MCPBridge
          </Button>
        </Link>
      </div>
    </main>
  );
}

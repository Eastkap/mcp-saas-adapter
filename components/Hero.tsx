import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plug } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background dot grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.55 0 0) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.84_0.12_162/0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <Badge
          variant="outline"
          className="mb-6 text-xs font-mono border-primary/40 text-primary bg-primary/5 px-3 py-1"
        >
          <Plug className="w-3 h-3 mr-1.5" />
          MCP Protocol v1.0 — 5 adapters live
        </Badge>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
          Plug Any SaaS Into
          <br />
          <span className="text-primary">the Agent Economy</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          MCPBridge is the adapter layer that lets AI agents call real SaaS
          actions — create a Notion page, send a Slack message, close a HubSpot
          deal — through a single MCP-compliant interface.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#adapters">
            <Button size="lg" className="font-mono text-sm px-8">
              Browse Adapters →
            </Button>
          </a>
          <a href="#playground">
            <Button
              size="lg"
              variant="outline"
              className="font-mono text-sm px-8 border-border/60 hover:border-primary/40"
            >
              Open Playground
            </Button>
          </a>
        </div>

        {/* Terminal-style status bar */}
        <div className="mt-16 inline-flex items-center gap-2 text-xs font-mono text-muted-foreground/60 border border-border/30 rounded px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>all systems operational</span>
          <span className="opacity-40">|</span>
          <span>5 adapters</span>
          <span className="opacity-40">|</span>
          <span>19 MCP tools</span>
        </div>
      </div>
    </section>
  );
}

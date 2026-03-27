import { Separator } from "@/components/ui/separator";
import { Plug } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-card/20">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Plug className="w-4 h-4 text-primary" />
              <span className="font-bold text-sm">MCPBridge</span>
            </div>
            <p className="text-xs text-muted-foreground max-w-xs">
              Like Zapier for agents. The missing adapter layer between legacy
              software and the agent economy.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono text-muted-foreground">
            <Link
              href="/blog"
              className="hover:text-foreground transition-colors"
            >
              /blog
            </Link>
            <a
              href="https://github.com/Eastkap/mcp-saas-adapter"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              github
            </a>
            <a
              href="https://mcp-bridge.limed.tech"
              className="hover:text-foreground transition-colors"
            >
              mcp-bridge.limed.tech
            </a>
          </div>
        </div>

        <Separator className="my-6 opacity-30" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground/60">
          <span>Made by Jacobo with love ❤️</span>
          <span className="font-mono">MCPBridge © 2025</span>
        </div>
      </div>
    </footer>
  );
}

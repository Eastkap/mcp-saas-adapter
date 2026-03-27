"use client";

import { useState } from "react";
import { adapters, type Adapter, type McpTool } from "@/lib/adapters";
import { AdapterCard } from "@/components/AdapterCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TerminalSquare, Play, ChevronRight } from "lucide-react";

export function McpPlayground() {
  const [activeAdapter, setActiveAdapter] = useState<Adapter | null>(null);
  const [activeTool, setActiveTool] = useState<McpTool | null>(null);
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleSelectAdapter = (adapter: Adapter) => {
    setActiveAdapter(adapter);
    setActiveTool(null);
    setTestOutput(null);
  };

  const handleTestTool = (tool: McpTool) => {
    setActiveTool(tool);
    setIsRunning(true);
    setTestOutput(null);
    // Simulate a brief "running" state
    setTimeout(() => {
      setTestOutput(JSON.stringify(tool.mockResponse, null, 2));
      setIsRunning(false);
    }, 600);
  };

  return (
    <section id="playground" className="py-16 max-w-6xl mx-auto px-4">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <TerminalSquare className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold">MCP Playground</h2>
        </div>
        <p className="text-muted-foreground text-sm">
          Pick an adapter, inspect its MCP tools, and run a live test call.
        </p>
      </div>

      {/* Adapter selector row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
        {adapters.map((adapter) => (
          <button
            key={adapter.id}
            onClick={() => handleSelectAdapter(adapter)}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg border text-xs font-mono transition-all ${
              activeAdapter?.id === adapter.id
                ? "border-primary/60 bg-primary/5 text-primary"
                : "border-border/50 text-muted-foreground hover:border-border hover:text-foreground bg-card"
            }`}
          >
            <span className="font-semibold">{adapter.name}</span>
            <Badge variant="secondary" className="text-xs px-1 py-0">
              {adapter.toolCount}
            </Badge>
          </button>
        ))}
      </div>

      {/* Main playground area */}
      {!activeAdapter ? (
        /* Empty state */
        <Card className="border-border/40 bg-card/50">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="relative mb-6">
              <TerminalSquare className="w-16 h-16 text-primary/30" />
              <div className="absolute -bottom-1 right-0 w-3 h-4 border-r-2 border-b-2 border-primary/30 animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">
              Pick an adapter to get started
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mb-6">
              Select any SaaS from the buttons above. You&apos;ll see the MCP
              tools it exposes — and you can test a call right here.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="font-mono text-xs text-muted-foreground"
              onClick={() =>
                document
                  .getElementById("adapters")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Browse Adapters ↑
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Tool list panel */}
          <Card className="border-border/50 bg-card">
            <CardHeader className="pb-3 border-b border-border/30">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-mono text-foreground">
                  {activeAdapter.name} — MCP Tools
                </CardTitle>
                <Badge variant="outline" className="text-xs font-mono">
                  {activeAdapter.toolCount} tools
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              {activeAdapter.tools.map((tool) => (
                <div
                  key={tool.name}
                  className={`rounded-md border p-3 transition-all ${
                    activeTool?.name === tool.name
                      ? "border-primary/50 bg-primary/5"
                      : "border-border/40 hover:border-border/70 bg-background/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-primary/60 flex-shrink-0 mt-0.5" />
                      <span className="text-xs font-mono text-primary font-semibold">
                        {tool.name}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs font-mono h-6 px-2 flex-shrink-0"
                      onClick={() => handleTestTool(tool)}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Test
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground pl-5 leading-relaxed">
                    {tool.description}
                  </p>
                  <div className="pl-5 mt-2 flex flex-wrap gap-1">
                    {tool.inputSchema.required.map((req) => (
                      <Badge
                        key={req}
                        variant="secondary"
                        className="text-xs px-1.5 py-0 font-mono"
                      >
                        {req}*
                      </Badge>
                    ))}
                    {Object.keys(tool.inputSchema.properties)
                      .filter((k) => !tool.inputSchema.required.includes(k))
                      .map((key) => (
                        <Badge
                          key={key}
                          variant="outline"
                          className="text-xs px-1.5 py-0 font-mono opacity-60"
                        >
                          {key}
                        </Badge>
                      ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Response panel */}
          <Card className="border-border/50 bg-card">
            <CardHeader className="pb-3 border-b border-border/30">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-mono text-foreground">
                  Response
                </CardTitle>
                {activeTool && (
                  <Badge
                    variant="outline"
                    className="text-xs font-mono text-primary border-primary/30"
                  >
                    {activeTool.name}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {!activeTool ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <p className="text-xs font-mono text-muted-foreground/50">
                    — click Test on any tool —
                  </p>
                </div>
              ) : isRunning ? (
                <div className="flex items-center gap-2 py-16 justify-center">
                  <span className="font-mono text-xs text-primary animate-pulse">
                    running {activeTool.name}...
                  </span>
                </div>
              ) : (
                <div className="relative">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground/50 mb-2">
                    <span className="text-primary/60">$</span>
                    <span>
                      mcp call {activeAdapter.name.toLowerCase()}/
                      {activeTool.name}
                    </span>
                  </div>
                  <pre className="font-mono text-xs leading-relaxed bg-background/50 border border-border/30 rounded-md p-4 overflow-auto max-h-80 text-foreground/90">
                    {testOutput}
                  </pre>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-xs font-mono text-primary/70">
                      200 OK — mock response
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}

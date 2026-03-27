"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  MessageSquare,
  Users,
  GitBranch,
  TrendingUp,
} from "lucide-react";
import type { Adapter } from "@/lib/adapters";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  MessageSquare,
  Users,
  GitBranch,
  TrendingUp,
};

interface AdapterCardProps {
  adapter: Adapter;
  isActive: boolean;
  onSelect: (adapter: Adapter) => void;
}

export function AdapterCard({ adapter, isActive, onSelect }: AdapterCardProps) {
  const Icon = iconMap[adapter.icon] || FileText;

  return (
    <Card
      className={`relative transition-all duration-200 cursor-pointer hover:border-primary/40 bg-card ${
        isActive ? "border-primary/60 ring-1 ring-primary/20" : "border-border/50"
      }`}
      onClick={() => onSelect(adapter)}
    >
      {isActive && (
        <div className="absolute top-3 right-3">
          <span className="w-2 h-2 rounded-full bg-primary block animate-pulse" />
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-md border border-border/60 bg-muted/30 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground text-sm">
                {adapter.name}
              </h3>
              <Badge
                variant="secondary"
                className="text-xs font-mono px-1.5 py-0"
              >
                {adapter.toolCount} tools
              </Badge>
              {adapter.status === "live" && (
                <Badge className="text-xs px-1.5 py-0 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                  live
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          {adapter.tagline}
        </p>
        <Button
          variant={isActive ? "default" : "outline"}
          size="sm"
          className="w-full text-xs font-mono"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(adapter);
          }}
        >
          {isActive ? "Connected ✓" : "Connect →"}
        </Button>
      </CardContent>
    </Card>
  );
}

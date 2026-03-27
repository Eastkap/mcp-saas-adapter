"use client";

import { useState } from "react";
import { adapters, type Adapter } from "@/lib/adapters";
import { AdapterCard } from "@/components/AdapterCard";
import { Plug } from "lucide-react";

export function AdapterDirectory() {
  const [activeAdapter, setActiveAdapter] = useState<Adapter | null>(null);

  const handleSelect = (adapter: Adapter) => {
    setActiveAdapter(adapter);
    // Scroll to playground
    setTimeout(() => {
      document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section id="adapters" className="py-16 max-w-6xl mx-auto px-4">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <Plug className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold">Adapter Directory</h2>
        </div>
        <p className="text-muted-foreground text-sm">
          Pre-built connectors for the SaaS tools agents need most. Each adapter
          ships with typed MCP tool schemas — ready to drop into any agent.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {adapters.map((adapter) => (
          <AdapterCard
            key={adapter.id}
            adapter={adapter}
            isActive={activeAdapter?.id === adapter.id}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </section>
  );
}

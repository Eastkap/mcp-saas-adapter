import { Hero } from "@/components/Hero";
import { AdapterDirectory } from "@/components/AdapterDirectory";
import { McpPlayground } from "@/components/McpPlayground";
import { Footer } from "@/components/Footer";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Separator className="opacity-20" />
      <AdapterDirectory />
      <Separator className="opacity-20" />
      <McpPlayground />
      <Footer />
    </main>
  );
}

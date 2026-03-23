import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useAllTemplates, useTemplatesByCategory } from "../hooks/useQueries";
import { generateWebsite } from "../lib/generateWebsite";

const CATEGORIES = ["All", "Business", "Portfolio", "Startup"];

const TEMPLATE_EMOJIS: Record<string, string> = {
  Business: "💼",
  Portfolio: "🎨",
  Startup: "🚀",
  Restaurant: "🍽️",
  Blog: "✍️",
  default: "🌐",
};

const TEMPLATE_GRADIENTS = [
  "from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30",
  "from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30",
  "from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30",
  "from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30",
  "from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30",
  "from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30",
];

// Fallback local templates for initial display
const LOCAL_TEMPLATES = [
  {
    id: "1",
    name: "Apex SaaS",
    category: "Startup",
    description: "Modern SaaS landing page with pricing and features",
  },
  {
    id: "2",
    name: "Studio Portfolio",
    category: "Portfolio",
    description: "Clean portfolio for designers and creatives",
  },
  {
    id: "3",
    name: "Nexus Corp",
    category: "Business",
    description: "Professional corporate website with team and services",
  },
  {
    id: "4",
    name: "Bloom Agency",
    category: "Business",
    description: "Creative agency showcase with bold typography",
  },
  {
    id: "5",
    name: "Maker Portfolio",
    category: "Portfolio",
    description: "Developer portfolio with project showcase",
  },
  {
    id: "6",
    name: "LaunchPad",
    category: "Startup",
    description: "Startup landing with waitlist and early access",
  },
];

function TemplateGrid({
  templates,
  onUse,
}: {
  templates: typeof LOCAL_TEMPLATES;
  onUse: (t: (typeof LOCAL_TEMPLATES)[0]) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map((t, idx) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.06, duration: 0.35 }}
          className="group bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:shadow-card hover:-translate-y-1 transition-all duration-200"
          data-ocid={`templates.item.${idx + 1}`}
        >
          <div
            className={`h-40 bg-gradient-to-br ${TEMPLATE_GRADIENTS[idx % TEMPLATE_GRADIENTS.length]} flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300`}
          >
            {TEMPLATE_EMOJIS[t.category] || TEMPLATE_EMOJIS.default}
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold">{t.name}</h3>
              <Badge variant="secondary" className="text-xs shrink-0">
                {t.category}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
              {t.description}
            </p>
            <Button
              size="sm"
              className="w-full gap-1.5"
              onClick={() => onUse(t)}
              data-ocid={`templates.primary_button.${idx + 1}`}
            >
              Use This Template <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function TemplatesPage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("All");
  const { data: backendTemplates, isLoading } = useAllTemplates();

  const displayTemplates =
    backendTemplates && backendTemplates.length > 0
      ? backendTemplates.map((t) => ({
          id: t.id,
          name: t.name,
          category: t.category,
          description: t.description,
        }))
      : LOCAL_TEMPLATES;

  const filtered =
    activeTab === "All"
      ? displayTemplates
      : displayTemplates.filter((t) => t.category === activeTab);

  const handleUse = (t: (typeof displayTemplates)[0]) => {
    // Navigate to home with the template prompt pre-filled
    navigate({ to: "/", search: { template: t.name } } as never);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
            data-ocid="nav.link"
          >
            <span className="text-primary">◆</span> SiteGenius
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              AI
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            data-ocid="theme.toggle"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="font-display text-5xl font-black tracking-tight mb-3">
            Templates
          </h1>
          <p className="text-muted-foreground text-lg">
            Start from a professionally designed template and customize it with
            AI.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            {CATEGORIES.map((c) => (
              <TabsTrigger key={c} value={c} data-ocid="category.tab">
                {c}
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIES.map((cat) => (
            <TabsContent key={cat} value={cat}>
              {isLoading ? (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  data-ocid="templates.loading_state"
                >
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="bg-card border border-border rounded-2xl overflow-hidden"
                    >
                      <Skeleton className="h-40 w-full" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-9 w-full mt-2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filtered.length > 0 ? (
                <TemplateGrid templates={filtered} onUse={handleUse} />
              ) : (
                <div
                  className="text-center py-20"
                  data-ocid="templates.empty_state"
                >
                  <p className="text-muted-foreground">
                    No templates in this category yet.
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>

      <footer className="border-t border-border py-8 px-6 mt-10">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}

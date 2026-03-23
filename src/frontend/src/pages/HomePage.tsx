import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Copy,
  ExternalLink,
  Layers,
  Layout,
  Moon,
  RefreshCw,
  Sparkles,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCreateProject } from "../hooks/useQueries";
import { generateWebsite } from "../lib/generateWebsite";

const EXAMPLE_PROMPTS = [
  "Portfolio site",
  "SaaS landing page",
  "Restaurant website",
  "E-commerce store",
];

const FEATURES = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "AI Generation",
    desc: "Describe your vision and watch an entire website materialize in seconds.",
  },
  {
    icon: <Layout className="w-5 h-5" />,
    title: "Live Editor",
    desc: "Fine-tune every section with an intuitive editor—no code required.",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: "One-Click Export",
    desc: "Download production-ready HTML/CSS/JS and deploy anywhere instantly.",
  },
];

const TEMPLATE_PREVIEWS = [
  {
    name: "Apex SaaS",
    gradient: "from-red-50 to-orange-50",
    emoji: "🚀",
    category: "Startup",
  },
  {
    name: "Studio Portfolio",
    gradient: "from-blue-50 to-indigo-50",
    emoji: "🎨",
    category: "Portfolio",
  },
  {
    name: "La Maison",
    gradient: "from-amber-50 to-yellow-50",
    emoji: "🍽️",
    category: "Restaurant",
  },
];

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHTML, setGeneratedHTML] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const createProject = useCreateProject();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first");
      return;
    }
    setIsGenerating(true);
    setGeneratedHTML(null);
    await new Promise((r) => setTimeout(r, 2500));
    const html = generateWebsite(prompt);
    setGeneratedHTML(html);
    setIsGenerating(false);
    toast.success("Your website is ready!");
  };

  const handleSaveToProjects = async () => {
    if (!identity) {
      toast.error("Please log in to save projects");
      login();
      return;
    }
    if (!generatedHTML) return;
    try {
      const slug = `site-${Date.now()}`;
      const id = await createProject.mutateAsync({
        title: prompt.slice(0, 40) || "My Website",
        prompt,
        sections: ["Hero", "Features", "Footer"],
        generatedHTML,
        shareableSlug: slug,
      });
      toast.success("Saved to projects!");
      navigate({ to: "/editor/$projectId", params: { projectId: id } });
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
            data-ocid="nav.link"
          >
            <span className="text-primary">◆</span>
            SiteGenius
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              AI
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate({ to: "/templates" })}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="templates.link"
            >
              Templates
            </button>
            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="dashboard.link"
            >
              Dashboard
            </button>
          </div>

          <div className="flex items-center gap-3">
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
            {identity ? (
              <Button
                size="sm"
                onClick={() => navigate({ to: "/dashboard" })}
                data-ocid="dashboard.primary_button"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={login}
                  data-ocid="login.button"
                >
                  Log In
                </Button>
                <Button
                  size="sm"
                  onClick={login}
                  data-ocid="signup.primary_button"
                >
                  Sign Up Free
                </Button>
              </>
            )}
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="pt-24 pb-20 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/8 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              Powered by AI
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-foreground">
              Build Websites with
              <br />
              <span className="text-primary">AI in Seconds</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed">
              Just describe your idea and watch it come to life instantly.
            </p>

            {/* Prompt Card */}
            <div className="bg-card border border-border rounded-2xl shadow-card p-4 text-left max-w-2xl mx-auto">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your website... e.g. 'A sleek SaaS landing page for a project management tool with a dark hero and pricing section'"
                className="border-0 shadow-none resize-none text-base bg-transparent focus-visible:ring-0 min-h-[100px] placeholder:text-muted-foreground/60"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey))
                    handleGenerate();
                }}
                data-ocid="prompt.textarea"
              />
              <div className="flex items-center justify-between mt-2 pt-3 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {EXAMPLE_PROMPTS.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPrompt(p)}
                      className="text-xs bg-secondary text-secondary-foreground hover:bg-accent px-3 py-1.5 rounded-full transition-colors font-medium"
                      data-ocid="prompt.button"
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="gap-2 shrink-0 ml-3"
                  data-ocid="generate.primary_button"
                >
                  {isGenerating ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  Generate
                </Button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Generation Result */}
        <AnimatePresence>
          {isGenerating && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-6 pb-16 max-w-2xl mx-auto"
              data-ocid="generate.loading_state"
            >
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="flex justify-center gap-2 mb-4">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse-dot"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground font-medium">
                  AI is building your website...
                </p>
              </div>
            </motion.section>
          )}

          {generatedHTML && !isGenerating && (
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="px-6 pb-20 max-w-4xl mx-auto"
              data-ocid="generate.success_state"
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="ml-3 text-sm text-muted-foreground font-medium">
                      Preview
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleGenerate}
                    className="gap-1.5 text-muted-foreground"
                    data-ocid="regenerate.button"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Regenerate
                  </Button>
                </div>
                <iframe
                  srcDoc={generatedHTML}
                  className="w-full h-[500px] border-0"
                  title="Generated website preview"
                  sandbox="allow-scripts"
                />
                <div className="flex flex-wrap gap-3 p-4 border-t border-border">
                  <Button
                    onClick={handleSaveToProjects}
                    className="gap-2"
                    data-ocid="save.primary_button"
                  >
                    <BookOpen className="w-4 h-4" />
                    Open in Editor
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSaveToProjects}
                    className="gap-2"
                    data-ocid="save.secondary_button"
                  >
                    Save to Projects
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleCopyLink}
                    className="gap-2"
                    data-ocid="copy.button"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </Button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Features */}
        <section className="px-6 py-20 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-4xl font-black tracking-tight text-center mb-4">
              Everything you need
            </h2>
            <p className="text-center text-muted-foreground mb-12">
              No design skills required.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:shadow-card transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                    {f.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Template Preview */}
        <section className="px-6 py-20 bg-secondary/30">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display text-3xl font-black tracking-tight">
                  Explore Templates
                </h2>
                <p className="text-muted-foreground mt-1">
                  Start from a professionally designed template
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/templates" })}
                className="gap-1.5"
                data-ocid="templates.secondary_button"
              >
                View All <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEMPLATE_PREVIEWS.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="group bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:shadow-card hover:-translate-y-1 transition-all duration-200"
                  onClick={() => navigate({ to: "/templates" })}
                >
                  <div
                    className={`h-40 bg-gradient-to-br ${t.gradient} flex items-center justify-center text-6xl`}
                  >
                    {t.emoji}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm">{t.name}</h3>
                      <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">
                        {t.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">◆</span>
            <span>SiteGenius AI</span>
          </div>
          <p>
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

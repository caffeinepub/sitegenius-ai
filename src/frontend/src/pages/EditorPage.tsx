import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUp,
  Download,
  Globe,
  Loader2,
  Monitor,
  Moon,
  Share2,
  Smartphone,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  useCreateProject,
  useGetProject,
  useUpdateProject,
} from "../hooks/useQueries";
import { generateWebsite } from "../lib/generateWebsite";

type ChatMessage = {
  id: string;
  role: "user" | "ai";
  content: string;
  html?: string;
  isLoading?: boolean;
};

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-gray-400"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.2,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

export default function EditorPage() {
  const { projectId } = useParams({ from: "/editor/$projectId" });
  const navigate = useNavigate();
  const isNew = projectId === "new";

  const { data: project, isLoading: projectLoading } = useGetProject(
    isNew ? "" : projectId,
  );
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();

  const [title, setTitle] = useState("Untitled Project");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentHTML, setCurrentHTML] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Populate from existing project
  useEffect(() => {
    if (project && !isNew) {
      setTitle(project.title);
      setCurrentHTML(project.generatedHTML);
      setSavedProjectId(project.id);
      const userMsg: ChatMessage = {
        id: "init-user",
        role: "user",
        content: project.prompt,
      };
      const aiMsg: ChatMessage = {
        id: "init-ai",
        role: "ai",
        content: `I've loaded your project "${project.title}". You can see the preview on the right. Feel free to describe any changes you'd like to make!`,
        html: project.generatedHTML,
      };
      setMessages([userMsg, aiMsg]);
    }
  }, [project, isNew]);

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }); // eslint-disable-line

  // Auto-resize textarea
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    const ta = e.target;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  };

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || isGenerating) return;

    setInputValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const userMsgId = `user-${Date.now()}`;
    const thinkingMsgId = `ai-thinking-${Date.now()}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", content: text },
      { id: thinkingMsgId, role: "ai", content: "", isLoading: true },
    ]);
    setIsGenerating(true);

    await new Promise((res) => setTimeout(res, 2500));

    const html = generateWebsite(text);
    setCurrentHTML(html);

    const aiContent = `Generated your website! Here's a live preview on the right. You can ask me to make changes or add new sections.`;

    setMessages((prev) =>
      prev.map((m) =>
        m.id === thinkingMsgId
          ? { id: thinkingMsgId, role: "ai", content: aiContent, html }
          : m,
      ),
    );
    setIsGenerating(false);

    // Save to backend
    try {
      if (isNew && !savedProjectId) {
        const newId = await createProject.mutateAsync({
          title: title === "Untitled Project" ? text.slice(0, 40) : title,
          prompt: text,
          sections: [],
          generatedHTML: html,
          shareableSlug: `site-${Date.now()}`,
        });
        setSavedProjectId(newId);
        navigate({
          to: "/editor/$projectId",
          params: { projectId: newId },
          replace: true,
        });
      } else {
        const pid = savedProjectId || projectId;
        if (pid && pid !== "new") {
          await updateProject.mutateAsync({
            id: pid,
            input: {
              title,
              prompt: text,
              sections: project?.sections || [],
              generatedHTML: html,
              shareableSlug: project?.shareableSlug || `site-${Date.now()}`,
            },
          });
        }
      }
    } catch {
      // Silent — preview still works
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      (e.key === "Enter" && !e.shiftKey) ||
      (e.key === "Enter" && e.ctrlKey)
    ) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleExport = () => {
    if (!currentHTML) return;
    const blob = new Blob([currentHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("HTML exported!");
  };

  const handleShare = () => {
    const slug = project?.shareableSlug || savedProjectId || "";
    if (slug) {
      navigator.clipboard.writeText(`${window.location.origin}/share/${slug}`);
      toast.success("Share link copied!");
    } else {
      toast.info("Generate a website first to share it.");
    }
  };

  if (projectLoading && !isNew) {
    return (
      <div
        className="h-screen bg-gray-950 flex items-center justify-center"
        data-ocid="editor.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <p className="text-gray-400 text-sm">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden flex" data-ocid="editor.panel">
      {/* ===== LEFT PANEL: Chat ===== */}
      <div
        className="w-[40%] flex flex-col bg-gray-950 text-white border-r border-gray-800 shrink-0"
        data-ocid="chat.panel"
      >
        {/* Left Top Bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-950">
          <button
            type="button"
            onClick={() => navigate({ to: "/dashboard" })}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors shrink-0"
            data-ocid="back.button"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 h-8 text-sm font-semibold bg-transparent border-0 shadow-none text-white placeholder:text-gray-500 focus-visible:ring-0 focus-visible:bg-gray-800/50 rounded-md px-2 transition-colors"
            data-ocid="title.input"
          />
          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors shrink-0"
            data-ocid="theme.toggle"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.length === 0 && (
            <div
              className="flex flex-col items-center justify-center h-full text-center py-16"
              data-ocid="chat.empty_state"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
                <span className="text-primary text-xl">◆</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-48">
                Describe your website to get started...
              </p>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "ai" && (
                  <div className="max-w-[85%]">
                    <p className="text-xs text-primary font-semibold mb-1 flex items-center gap-1">
                      <span>◆</span> SiteGenius AI
                    </p>
                    <div className="bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 leading-relaxed">
                      {msg.isLoading ? <ThinkingDots /> : msg.content}
                    </div>
                  </div>
                )}
                {msg.role === "user" && (
                  <div className="max-w-[85%]">
                    <div className="bg-primary rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-gray-800 bg-gray-950">
          <div className="flex items-end gap-2 bg-gray-900 border border-gray-700 rounded-2xl px-4 py-3 focus-within:border-gray-500 transition-colors">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Describe your website..."
              rows={1}
              disabled={isGenerating}
              className="flex-1 bg-transparent text-sm text-white placeholder:text-gray-500 resize-none outline-none min-h-[24px] max-h-32 overflow-y-auto leading-6 disabled:opacity-50"
              data-ocid="chat.textarea"
            />
            <Button
              size="sm"
              onClick={handleSend}
              disabled={isGenerating || !inputValue.trim()}
              className="w-8 h-8 p-0 rounded-xl shrink-0"
              data-ocid="chat.submit_button"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ArrowUp className="w-3.5 h-3.5" />
              )}
            </Button>
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>

      {/* ===== RIGHT PANEL: Preview ===== */}
      <div className="flex-1 flex flex-col bg-background min-w-0">
        {/* Right Top Bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border bg-card shrink-0">
          {/* URL bar */}
          <div className="flex items-center gap-2 bg-secondary/60 rounded-lg px-3 py-1.5 text-xs text-muted-foreground flex-1 min-w-0">
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">preview.sitegenius.ai</span>
          </div>

          {/* Desktop/Mobile toggle */}
          <div className="flex items-center gap-0.5 bg-secondary rounded-lg p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobile(false)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                !isMobile
                  ? "bg-card shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid="desktop.toggle"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setIsMobile(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isMobile
                  ? "bg-card shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid="mobile.toggle"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="gap-1.5 text-xs h-8"
              data-ocid="share.button"
            >
              <Share2 className="w-3 h-3" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={!currentHTML}
              className="gap-1.5 text-xs h-8"
              data-ocid="export.button"
            >
              <Download className="w-3 h-3" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        {/* Preview frame */}
        <div className="flex-1 overflow-hidden bg-secondary/20 flex items-start justify-center p-4">
          <motion.div
            animate={{ width: isMobile ? 390 : "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="relative bg-card border border-border rounded-xl overflow-hidden shadow-sm h-full"
            style={{ maxWidth: isMobile ? 390 : "100%" }}
          >
            {isMobile && (
              <div className="flex items-center justify-center gap-2 px-4 py-2 border-b border-border bg-secondary/30 shrink-0">
                <div className="w-12 h-1 rounded-full bg-border" />
              </div>
            )}

            {/* Loading overlay */}
            <AnimatePresence>
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4"
                  data-ocid="preview.loading_state"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-xl animate-pulse">
                      ◆
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">
                      Generating your website...
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      This takes a moment
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 w-48">
                    {["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"].map(
                      (k) => (
                        <Skeleton key={k} className="h-4 rounded" />
                      ),
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* No content yet */}
            {!currentHTML && !isGenerating ? (
              <div
                className="flex flex-col items-center justify-center h-full text-center px-8"
                data-ocid="preview.empty_state"
              >
                <div className="text-6xl mb-4">🌐</div>
                <h3 className="font-semibold text-lg mb-2">No preview yet</h3>
                <p className="text-sm text-muted-foreground">
                  Describe your website in the chat to generate a live preview
                </p>
              </div>
            ) : (
              <iframe
                srcDoc={currentHTML}
                className="w-full h-full border-0"
                title="Website preview"
                sandbox="allow-scripts"
                data-ocid="preview.canvas_target"
              />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ExternalLink, Sparkles } from "lucide-react";
import { useGetProjectBySlug } from "../hooks/useQueries";

export default function SharePage() {
  const { slug } = useParams({ from: "/share/$slug" });
  const navigate = useNavigate();
  const { data: project, isLoading, isError } = useGetProjectBySlug(slug);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top bar */}
      <header className="h-12 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-2 font-display font-bold text-base text-foreground"
          data-ocid="nav.link"
        >
          <span className="text-primary">◆</span> SiteGenius AI
        </button>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-semibold">
            <Sparkles className="w-3 h-3" /> Made with SiteGenius AI
          </div>
          <Button
            size="sm"
            onClick={() => navigate({ to: "/" })}
            className="gap-1.5"
            data-ocid="create.primary_button"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Create Your Own
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col">
        {isLoading && (
          <div className="flex-1 p-6" data-ocid="share.loading_state">
            <Skeleton className="w-full h-full min-h-[600px] rounded-xl" />
          </div>
        )}

        {isError && (
          <div
            className="flex-1 flex items-center justify-center"
            data-ocid="share.error_state"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="font-display text-2xl font-bold mb-2">
                Page Not Found
              </h2>
              <p className="text-muted-foreground mb-6">
                This shared website doesn't exist or has been removed.
              </p>
              <Button onClick={() => navigate({ to: "/" })}>
                Build Your Own
              </Button>
            </div>
          </div>
        )}

        {project && (
          <iframe
            srcDoc={project.generatedHTML}
            className="flex-1 w-full border-0"
            style={{ minHeight: "calc(100vh - 48px)" }}
            title={project.title}
            sandbox="allow-scripts"
          />
        )}
      </main>
    </div>
  );
}

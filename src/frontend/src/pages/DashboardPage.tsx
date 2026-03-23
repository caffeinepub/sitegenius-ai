import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Moon,
  Pencil,
  Plus,
  Share2,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useDeleteProject, useMyProjects } from "../hooks/useQueries";

const PROJECT_GRADIENTS = [
  "from-red-400 to-orange-400",
  "from-blue-400 to-indigo-500",
  "from-green-400 to-teal-500",
  "from-purple-400 to-pink-500",
  "from-amber-400 to-yellow-500",
  "from-cyan-400 to-blue-400",
];

function formatDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const { theme, setTheme } = useTheme();
  const { data: projects, isLoading } = useMyProjects();
  const deleteProject = useDeleteProject();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteProject.mutateAsync(id);
      toast.success("Project deleted");
    } catch {
      toast.error("Failed to delete project");
    } finally {
      setDeletingId(null);
    }
  };

  const goToNewProject = () =>
    navigate({ to: "/editor/$projectId", params: { projectId: "new" } });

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
            {!identity && (
              <Button size="sm" onClick={login} data-ocid="login.button">
                Log In
              </Button>
            )}
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {!identity ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32"
            data-ocid="auth.card"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl font-black mb-3">
              Your Projects Await
            </h2>
            <p className="text-muted-foreground mb-8">
              Log in to view and manage your saved websites.
            </p>
            <Button onClick={login} data-ocid="login.primary_button">
              Log In to Continue
            </Button>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="font-display text-4xl font-black tracking-tight">
                  My Projects
                </h1>
                <p className="text-muted-foreground mt-1">
                  {projects?.length ?? 0} website
                  {(projects?.length ?? 0) !== 1 ? "s" : ""}
                </p>
              </div>
              <Button
                onClick={goToNewProject}
                className="gap-2"
                data-ocid="new_project.primary_button"
              >
                <Plus className="w-4 h-4" /> New Project
              </Button>
            </div>

            {isLoading ? (
              <div
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                data-ocid="projects.loading_state"
              >
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-2xl overflow-hidden"
                  >
                    <Skeleton className="h-40 w-full" />
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : projects && projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.35 }}
                    className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-card hover:-translate-y-0.5 transition-all duration-200"
                    data-ocid={`projects.item.${idx + 1}`}
                  >
                    <div
                      className={`h-40 bg-gradient-to-br ${
                        PROJECT_GRADIENTS[idx % PROJECT_GRADIENTS.length]
                      } flex items-center justify-center`}
                    >
                      <span className="text-4xl">🌐</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold truncate mb-1">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3">
                        {formatDate(project.createdAt)}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 flex-1"
                          onClick={() =>
                            navigate({
                              to: "/editor/$projectId",
                              params: { projectId: project.id },
                            })
                          }
                          data-ocid={`projects.edit_button.${idx + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" /> Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="px-2.5"
                          onClick={() => {
                            navigator.clipboard.writeText(
                              `${window.location.origin}/share/${project.shareableSlug}`,
                            );
                            toast.success("Link copied!");
                          }}
                          data-ocid={`projects.secondary_button.${idx + 1}`}
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="px-2.5 text-destructive hover:text-destructive"
                              data-ocid={`projects.delete_button.${idx + 1}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent data-ocid="delete.dialog">
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Delete project?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. "{project.title}"
                                will be permanently deleted.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel data-ocid="delete.cancel_button">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(project.id)}
                                disabled={deletingId === project.id}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                data-ocid="delete.confirm_button"
                              >
                                {deletingId === project.id
                                  ? "Deleting..."
                                  : "Delete"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24"
                data-ocid="projects.empty_state"
              >
                <div className="text-7xl mb-6">🌐</div>
                <h3 className="font-display text-2xl font-bold mb-2">
                  No projects yet
                </h3>
                <p className="text-muted-foreground mb-8">
                  Create your first AI-generated website to get started.
                </p>
                <Button
                  onClick={goToNewProject}
                  data-ocid="create.primary_button"
                >
                  Create Your First Site
                </Button>
              </motion.div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-border py-8 px-6 mt-20">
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

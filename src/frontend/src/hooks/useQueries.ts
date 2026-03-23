import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Project, ProjectInput, Template } from "../backend";
import { useActor } from "./useActor";

export function useMyProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["myProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProject(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Project>({
    queryKey: ["project", id],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getProject(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetProjectBySlug(slug: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Project>({
    queryKey: ["project-slug", slug],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getProjectBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useAllTemplates() {
  const { actor, isFetching } = useActor();
  return useQuery<Template[]>({
    queryKey: ["templates"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTemplates();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTemplatesByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Template[]>({
    queryKey: ["templates", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getAllTemplates();
      return actor.getTemplatesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProjectInput) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createProject(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProjects"] });
    },
  });
}

export function useUpdateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: ProjectInput }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.updateProject(id, input);
    },
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: ["project", id] });
      qc.invalidateQueries({ queryKey: ["myProjects"] });
    },
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.deleteProject(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProjects"] });
    },
  });
}

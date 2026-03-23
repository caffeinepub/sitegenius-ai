import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ProjectInput {
    title: string;
    prompt: string;
    sections: Array<string>;
    generatedHTML: string;
    shareableSlug: string;
}
export interface Project {
    id: string;
    title: string;
    createdAt: Time;
    user: Principal;
    prompt: string;
    sections: Array<string>;
    generatedHTML: string;
    shareableSlug: string;
}
export interface UserProfile {
    name: string;
}
export interface Template {
    id: string;
    name: string;
    htmlContent: string;
    description: string;
    category: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(input: ProjectInput): Promise<string>;
    deleteProject(id: string): Promise<void>;
    getAllProjects(): Promise<Array<Project>>;
    getAllTemplates(): Promise<Array<Template>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyProjects(): Promise<Array<Project>>;
    getProject(id: string): Promise<Project>;
    getProjectBySlug(slug: string): Promise<Project>;
    getTemplatesByCategory(category: string): Promise<Array<Template>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initialize(adminToken: string, userProvidedToken: string): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchTemplates(searchText: string): Promise<Array<Template>>;
    updateProject(id: string, input: ProjectInput): Promise<void>;
}

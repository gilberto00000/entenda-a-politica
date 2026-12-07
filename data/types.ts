import type { LucideIcon } from "lucide-react";

export type Page = "inicio" | "poderes" | "cargos" | "perguntas";
export type Role = { name:string; power:string; sphere:string; icon:LucideIcon; color:string; what:string; where:string; situations:string[]; limits:string; example?:string };

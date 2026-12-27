"use client";

import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiHtml5,
  SiCss,
  SiRadixui,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiJsonwebtokens,
  SiSupabase,
  SiPostgresql,
  SiMongodb,
  SiVercel,
  SiCloudinary,
  SiGooglegemini,
  SiAnthropic,
  SiMapbox,
  SiLeaflet,
  SiGit,
  SiGithub,
  SiVite,
  SiPostman,
} from "react-icons/si";
import { BarChart3, Layers, Server } from "lucide-react";

const ICON_MAP: Record<string, IconType> = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  framermotion: SiFramer,
  html5: SiHtml5,
  css3: SiCss,
  radix: SiRadixui,
  nodejs: SiNodedotjs,
  express: SiExpress,
  socketio: SiSocketdotio,
  jwt: SiJsonwebtokens,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  vercel: SiVercel,
  cloudinary: SiCloudinary,
  gemini: SiGooglegemini,
  anthropic: SiAnthropic,
  mapbox: SiMapbox,
  leaflet: SiLeaflet,
  git: SiGit,
  github: SiGithub,
  vite: SiVite,
  postman: SiPostman,
};

interface SkillIconProps {
  id: string;
  className?: string;
  color?: string;
}

export function SkillIcon({ id, className = "w-6 h-6", color }: SkillIconProps) {
  const Icon = ICON_MAP[id];
  if (Icon) {
    return <Icon className={className} style={color ? { color } : undefined} />;
  }
  if (id === "zustand") {
    return <Layers className={className} style={color ? { color } : undefined} />;
  }
  if (id === "recharts") {
    return <BarChart3 className={className} style={color ? { color } : undefined} />;
  }
  if (id === "restapi") {
    return <Server className={className} style={color ? { color } : undefined} />;
  }
  return <Layers className={className} style={color ? { color } : undefined} />;
}

const NAME_TO_ID: Record<string, string> = {
  "Next.js": "nextjs",
  React: "react",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "Tailwind CSS": "tailwindcss",
  "Framer Motion": "framermotion",
  HTML5: "html5",
  CSS3: "css3",
  Zustand: "zustand",
  "Radix UI": "radix",
  Recharts: "recharts",
  "Node.js": "nodejs",
  Express: "express",
  "Express.js": "express",
  "Socket.IO": "socketio",
  JWT: "jwt",
  Supabase: "supabase",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Vercel: "vercel",
  Cloudinary: "cloudinary",
  "Gemini AI": "gemini",
  "Mapbox GL": "mapbox",
  Leaflet: "leaflet",
  Git: "git",
  GitHub: "github",
  Vite: "vite",
  Postman: "postman",
  "REST APIs": "restapi",
};

export function resolveSkillIconId(name: string): string | null {
  return NAME_TO_ID[name] ?? null;
}

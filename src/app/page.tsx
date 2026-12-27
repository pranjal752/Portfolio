import { existsSync, readdirSync } from "node:fs";
import { PortfolioClient } from "@/components/PortfolioClient";
import { PROFILE } from "@/data/portfolio";

export default function HomePage() {
  const portrait = existsSync(`public${PROFILE.photoPath}`)
    ? PROFILE.photoPath
    : "/silhouette.webp";
  const assets = readdirSync("public");
  const cover = assets.find(name => /^internship-cover\.(png|jpe?g|webp|avif)$/i.test(name));
  const screenshots: Record<string, string> = {};
  if (existsSync("public/projects")) {
    for (const file of readdirSync("public/projects")) {
      const match = /^([a-z0-9-]+)\.(png|jpe?g|webp|avif)$/i.exec(file);
      if (match) screenshots[match[1].toLowerCase()] = "/projects/" + file;
    }
  }
  return <PortfolioClient internshipCover={cover ? "/" + cover : undefined} portrait={portrait} screenshots={screenshots} />;
}

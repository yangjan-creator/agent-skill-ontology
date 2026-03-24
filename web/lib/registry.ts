import fs from "node:fs";
import path from "node:path";

export interface Skill {
  id: string;
  name: string;
  dimension: "core" | "cognitive" | "actionable" | "templates" | "personas";
  description: string;
  status: "wanted" | "draft" | "alpha" | "stable";
  author?: string;
  github_url?: string;
  dependencies?: string[];
}

export function loadSkills(): Skill[] {
  const registryDir = path.resolve(process.cwd(), "../registry");
  const files = fs.readdirSync(registryDir).filter((f) => f !== "schema.json" && f.endsWith(".json"));
  return files.map((f) => JSON.parse(fs.readFileSync(path.join(registryDir, f), "utf-8")) as Skill);
}

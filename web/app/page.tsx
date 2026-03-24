import { loadSkills, type Skill } from "@/lib/registry";
import { SkillDirectory } from "./skill-directory";

export default function Home() {
  const skills = loadSkills();
  return <SkillDirectory skills={skills} />;
}

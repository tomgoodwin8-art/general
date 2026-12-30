import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

/** Date a page's source last changed in git, or undefined if unknown. */
export function lastChanged(pathname) {
  const p = pathname.replace(/^\/|\/$/g, "");
  const file = p === "" ? "src/pages/index.astro"
    : p.startsWith("services/") ? "src/data/site.ts"
    : p === "guides" ? "src/pages/guides/index.astro"
    : p.startsWith("guides/") ? `src/content/${p}.md`
    : `src/pages/${p}.astro`;
  if (!existsSync(file)) return undefined;
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI", "--", file], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
}

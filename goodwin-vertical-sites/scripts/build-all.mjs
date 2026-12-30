import { execFileSync } from "node:child_process";
for (const key of ["dental", "vets", "trades", "care"]) {
  console.log(`\n== ${key}`);
  execFileSync("npx", ["astro", "build"], { stdio: "inherit", env: { ...process.env, SITE_KEY: key } });
}

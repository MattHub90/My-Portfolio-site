// Builds the site as plain HTML/CSS/JS files for WAMP (or any Apache/PHP host).
// Usage:  npm run build:static              → for http://localhost/portfolio/
//         npm run build:static -- /my-site  → for http://localhost/my-site/
//         npm run build:static -- /         → for a site at the root of the server
// The result is in the `out` folder: copy its contents into C:\wamp64\www\portfolio
import { spawnSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync } from "node:fs";

const arg = process.argv[2] ?? "/portfolio";
const basePath = arg === "/" ? "" : "/" + arg.replace(/^\/+|\/+$/g, "");

// robots.txt and sitemap.xml are only useful on the live site (for search engines),
// and Next.js can't export them while the site also supports Vercel, so they are
// set aside during the static build and always put back afterwards.
const setAside = ["app/robots.ts", "app/sitemap.ts"].filter((f) => existsSync(f));
const restore = () => setAside.forEach((f) => existsSync(`${f}.off`) && renameSync(`${f}.off`, f));
process.on("SIGINT", () => {}); // let Ctrl+C stop the build but still run the restore below

let status = 1;
try {
  setAside.forEach((f) => renameSync(f, `${f}.off`));
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, STATIC_EXPORT: "1", BASE_PATH: basePath },
  });
  status = result.status ?? 1;
} finally {
  restore();
}
if (status !== 0) process.exit(status);

// Tells Apache to show the site's own 404 page for unknown addresses.
writeFileSync("out/.htaccess", `ErrorDocument 404 ${basePath}/404.html\n`);
console.log(`\nStatic site ready in the "out" folder (for ${basePath || "/"}).`);

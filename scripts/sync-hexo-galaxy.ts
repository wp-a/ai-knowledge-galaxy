import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const projectRoot = resolve(__dirname, "..");
const exportDir = join(projectRoot, "out");
const hexoGalaxyDir = "/Users/wangpeng/博客/Hexo_Blog_Source/source/galaxy";

if (!existsSync(exportDir)) {
  throw new Error("Missing static export. Run `npm run build` before syncing to Hexo.");
}

mkdirSync(hexoGalaxyDir, { recursive: true });
rmSync(hexoGalaxyDir, { recursive: true, force: true });
mkdirSync(hexoGalaxyDir, { recursive: true });
cpSync(exportDir, hexoGalaxyDir, { recursive: true });

console.log(`Synced static Galaxy export to ${hexoGalaxyDir}`);

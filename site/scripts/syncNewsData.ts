import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const repositoryDataDirectory = fileURLToPath(new URL("../../data/", import.meta.url));
const publishedDataDirectory = fileURLToPath(new URL("../public/data/", import.meta.url));
const daysIndexSource = `${repositoryDataDirectory}index.json`;
const dailyNewsSourceDirectory = `${repositoryDataDirectory}days`;

if (!existsSync(daysIndexSource)) {
  throw new Error(`Missing ${daysIndexSource}; run the news collector first.`);
}

rmSync(publishedDataDirectory, { recursive: true, force: true });
mkdirSync(publishedDataDirectory, { recursive: true });
cpSync(daysIndexSource, `${publishedDataDirectory}index.json`);
if (existsSync(dailyNewsSourceDirectory)) {
  cpSync(dailyNewsSourceDirectory, `${publishedDataDirectory}days`, { recursive: true });
}

console.log(`Synced news data into ${publishedDataDirectory}`);

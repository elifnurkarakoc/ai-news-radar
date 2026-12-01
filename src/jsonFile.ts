import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

export async function readJsonFileOrDefault<FileContent>(filePath: string, defaultContent: FileContent): Promise<FileContent> {
  try {
    return JSON.parse(await readFile(filePath, "utf8")) as FileContent;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return defaultContent;
    }
    throw error;
  }
}

export async function writeJsonFile(filePath: string, content: unknown): Promise<void> {
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

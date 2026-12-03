import { readFileSync } from "node:fs";

export function readNumberArray(path: string): number[] {
  const text = readFileSync(path, "utf-8");

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON in ${path}`);
  }

  if (!Array.isArray(data) || !data.every((n) => typeof n === "number")) {
    throw new Error(`${path} is not a JSON array of numbers`);
  }

  return data;
}

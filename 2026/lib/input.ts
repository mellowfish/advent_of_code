import * as fs from "fs";

export function inputFromFile({
  day,
  name = "full",
}: {
  day: string;
  name?: string;
}): string {
  return fs.readFileSync(`${day}/inputs/${name}.txt`, "utf-8").trim();
}

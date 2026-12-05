/**
 * Tagged template for inline multiline puzzle input: trims the whole string
 * and each line, so examples can be indented to match surrounding code.
 */
export function grid(
  strings: TemplateStringsArray,
  ...values: unknown[]
): string {
  return String.raw(strings, ...values)
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .join("\n");
}

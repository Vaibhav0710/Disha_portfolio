const PLACEHOLDER = /\[[^\]]+\]/;

export function isPlaceholder(text: string): boolean {
  return PLACEHOLDER.test(text);
}

/** Returns the path of every value that still holds [placeholder] text, e.g. "hero.metrics.0.value". */
export function findPlaceholders(value: unknown, path = ""): string[] {
  if (typeof value === "string") return isPlaceholder(value) ? [path] : [];
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    findPlaceholders(child, path ? `${path}.${key}` : key),
  );
}

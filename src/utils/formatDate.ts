export function formatDate(date: string | null, fallback = "No expiry"): string {
  if (!date) return fallback;
  return new Date(date).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
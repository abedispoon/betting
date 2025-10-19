export function getName(team: unknown): string {
  if (!team) return "";
  if (typeof team === "string") return team;
  try {
    const t = team as any;
    return t.name || t.shortName || t.displayName || "";
  } catch (e) {
    return "";
  }
}

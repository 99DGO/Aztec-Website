export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO
  time?: string;
  venue?: string;
  summary?: string;
  membersOnly?: boolean;
};
export const upcoming: EventItem[] = [
  { id: "women-in-finance", title: "Talk: Women in Finance", date: "2026-03-04", time: "18:00", membersOnly: true, summary: "A keynote on challenges and opportunities in finance." },
  { id: "mckinsey-ceo", title: "Talk: Leadership & Strategy", date: "2026-03-25", time: "18:00", membersOnly: true },
  { id: "structured-products", title: "Workshop: Structured Products", date: "2025-11-04", time: "16:00–20:00", venue: "Zurich HQ", membersOnly: true, summary: "Hands-on case study and networking apéro." },
  { id: "cevian", title: "Keynote: Active Ownership", date: "2025-12-03", time: "18:30–19:30", venue: "HSG A01-013" },
];
export const past: EventItem[] = [
  { id: "summer-closing", title: "Student Summer Closing", date: "2025-09-18", time: "23:00–06:00", venue: "Zurich" },
  { id: "disciplina-crossbow", title: "Disciplina AM + Crossbow Partners", date: "2025-05-20", time: "15:00–18:00", venue: "Zürich" },
];

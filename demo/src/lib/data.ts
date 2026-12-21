export type Status = "paid" | "pending" | "overdue" | "draft";
export type Invoice = { id: string; customer: string; plan: string; amount: number; status: Status; issued: string; due: string; owner: string };
export const STATUSES: Status[] = ["paid", "pending", "overdue", "draft"];

const OWNERS = ["Alex Kim", "Priya Nair", "Tom Okafor", "Lena Brandt"];
export const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const BASE: [string, string, number, Status, string][] = [
  ["Northwind Labs", "Enterprise", 12400, "paid", "2026-03-28"], ["Blue Harbor", "Pro", 2180, "pending", "2026-03-25"],
  ["Kestrel AI", "Pro", 2180, "paid", "2026-03-22"], ["Oakline Studio", "Starter", 490, "overdue", "2026-03-19"],
  ["Paper Moon", "Enterprise", 9870, "paid", "2026-03-16"], ["Juniper & Co", "Pro", 2180, "draft", "2026-03-13"],
  ["Vale Health", "Enterprise", 14050, "paid", "2026-03-10"], ["Copperline", "Starter", 490, "pending", "2026-03-07"],
  ["Fieldnote", "Pro", 2640, "paid", "2026-03-05"], ["Harbor & Pine", "Starter", 490, "paid", "2026-03-04"],
  ["Lumen Works", "Enterprise", 11200, "pending", "2026-03-03"], ["Quiet Coast", "Pro", 2180, "paid", "2026-03-02"],
  ["Tidewater", "Pro", 1960, "overdue", "2026-02-27"], ["Mossbank", "Starter", 490, "paid", "2026-02-25"],
  ["Halden Freight", "Enterprise", 8700, "paid", "2026-02-22"], ["Opal Dental", "Starter", 490, "draft", "2026-02-20"],
  ["Riverbend", "Pro", 2180, "paid", "2026-02-18"], ["Saltgrass", "Pro", 2400, "pending", "2026-02-15"],
];
/** The list above, then three earlier rounds of the same customers, all paid, so the table has pages to turn. */
export const INVOICES: Invoice[] = [0, 1, 2, 3].flatMap((round) => BASE.map(([customer, plan, amount, status, issued], i) => {
  const date = addDays(issued, -45 * round);
  return { id: `INV-${1048 - round * BASE.length - i}`, customer, plan, amount, status: round ? "paid" : status, issued: date, due: addDays(date, 30), owner: OWNERS[i % OWNERS.length]! };
}));
export type Customer = { id: string; name: string; plan: string; owner: string; standing: "active" | "overdue"; count: number; billed: number; last: string };
/** One row per customer, newest invoice first. */
export const customersOf = (rows: Invoice[]): Customer[] => [...new Set(rows.map((r) => r.customer))].map((name) => {
  const own = rows.filter((r) => r.customer === name).sort((a, b) => (a.issued < b.issued ? 1 : -1)), top = own[0]!;
  return { id: name, name, plan: top.plan, owner: top.owner, standing: own.some((r) => r.status === "overdue") ? "overdue" : "active", count: own.length, billed: own.reduce((t, r) => t + r.amount, 0), last: top.issued };
});
/** Options for a searchable select: each distinct value, with how many rows have it. */
export const countBy = (rows: Invoice[], of: (r: Invoice) => string) =>
  [...new Set(rows.map(of))].sort().map((v) => ({ value: v, label: v, hint: String(rows.filter((r) => of(r) === v).length) }));

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const usdShort = (n: number) => (n >= 1000 ? `$${+(n / 1000).toFixed(1)}k` : `$${n}`);
export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const pts = (labels: string[], values: number[]) => labels.map((label, i) => ({ label, values: { revenue: values[i]! } }));
export const REVENUE = {
  Daily: pts(["Mar 17", "Mar 18", "Mar 19", "Mar 20", "Mar 21", "Mar 22", "Mar 23", "Mar 24", "Mar 25", "Mar 26", "Mar 27", "Mar 28", "Mar 29", "Mar 30"], [5200, 6100, 5700, 7400, 4300, 3900, 6800, 9840, 7900, 7100, 8200, 6600, 4700, 6900]),
  Weekly: pts(["Jan 12", "Jan 19", "Jan 26", "Feb 2", "Feb 9", "Feb 16", "Feb 23", "Mar 2", "Mar 9", "Mar 16"], [31200, 34800, 33100, 36900, 35400, 39800, 38200, 42600, 41100, 48240]),
  Monthly: pts(["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"], [128000, 139000, 151000, 146000, 162000, 181000]),
};
/** Monthly revenue next to the same month a year before. */
export const YEARS = {
  series: [{ key: "now", label: "This year" }, { key: "before", label: "Last year" }],
  points: REVENUE.Monthly.map((p, i) => ({ label: p.label, values: { now: p.values.revenue, before: [98000, 112000, 120000, 131000, 128000, 144000][i]! } })),
};
export const PLANS = [
  { key: "enterprise", label: "Enterprise", value: 84 }, { key: "pro", label: "Pro", value: 412 }, { key: "starter", label: "Starter", value: 938 },
];
export const SOURCES = [
  { key: "search", label: "Organic search", value: 4120 }, { key: "direct", label: "Direct", value: 2860 },
  { key: "referral", label: "Referral", value: 1790 }, { key: "social", label: "Social", value: 1210 },
];
export const TOP = [
  { key: "a", label: "Vale Health", value: 14050 }, { key: "b", label: "Northwind Labs", value: 12400 },
  { key: "c", label: "Lumen Works", value: 11200 }, { key: "d", label: "Paper Moon", value: 9870 },
];

export type Stage = "todo" | "in_progress" | "review" | "done";
export type Task = { id: string; title: string; project: string; stage: Stage; due: string; progress: number };
export const STAGES: { key: Stage; label: string; color: string }[] = [
  { key: "todo", label: "To do", color: "var(--chart-7)" }, { key: "in_progress", label: "In progress", color: "var(--chart-2)" },
  { key: "review", label: "In review", color: "var(--chart-8)" }, { key: "done", label: "Done", color: "var(--chart-5)" },
];
export const TASKS: Task[] = ([
  ["Map the checkout flow", "Atlas redesign", "todo", "Apr 4", 0], ["Write empty states", "Mobile onboarding", "todo", "Apr 6", 0], ["Audit table headers", "Docs site", "todo", "Apr 9", 10],
  ["New invoice form", "Billing v2", "in_progress", "Apr 2", 60], ["Search ranking tests", "Search revamp", "in_progress", "Apr 3", 35],
  ["Dark mode pass", "Atlas redesign", "review", "Apr 1", 90], ["Welcome email copy", "Mobile onboarding", "review", "Mar 31", 85],
  ["Icon migration", "Docs site", "done", "Mar 27", 100], ["Plan switcher", "Billing v2", "done", "Mar 25", 100],
] as [string, string, Stage, string, number][]).map(([title, project, stage, due, progress], i) => ({ id: `T${i + 1}`, title, project, stage, due, progress }));

/** A year of daily updates up to Mar 30, 2026. Made from a fixed formula, so every load shows the same picture. */
export const ACTIVITY = Array.from({ length: 365 }, (_, i) => {
  const day = new Date(Date.UTC(2026, 2, 30) - (364 - i) * 86_400_000), weekend = day.getUTCDay() % 6 === 0;
  const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1, push = 0.55 + 0.45 * Math.sin(i / 19);
  return { date: day.toISOString().slice(0, 10), value: Math.max(0, Math.round(Math.abs(noise) * (weekend ? 5 : 21) * push - (weekend ? 2 : 1))) };
});

export type Notice = { id: string; title: string; text: string; time: string; unread: boolean; href: string; /** Fills the search on the page it opens. */ find?: string };
export const NOTICES: Notice[] = [
  { id: "n1", title: "Oakline Studio is overdue", text: "INV-1045 was due on Apr 18.", time: "2h ago", unread: true, href: "/invoices", find: "INV-1045" },
  { id: "n2", title: "Northwind Labs paid", text: "$12,400 for INV-1048.", time: "5h ago", unread: true, href: "/invoices", find: "INV-1048" },
  { id: "n3", title: "Dark mode pass is in review", text: "Atlas redesign", time: "Yesterday", unread: false, href: "/projects", find: "Dark mode pass" },
  { id: "n4", title: "Kestrel AI paid", text: "$2,180 for INV-1046.", time: "Mar 28", unread: false, href: "/invoices", find: "INV-1046" },
];

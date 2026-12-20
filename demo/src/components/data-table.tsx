"use client";
import { Popover } from "@base-ui/react/popover";
import { useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon, ArrowUp01Icon, Cancel01Icon, Download04Icon, FilterIcon, PlusSignIcon, PreferenceHorizontalIcon, Search01Icon, UnfoldMoreIcon } from "@hugeicons/core-free-icons";
import { SearchableSelect, SelectField, type Option } from "./select";
import { Button, Check, cx, Dialog, Field, Icon, IconButton, pageTitle, popupClass, Segmented, Tile, type Variant } from "./ui";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  /** Plain value, used for sorting and the CSV file. */
  value: (row: T) => string | number;
  /** Place on the phone card. Columns without one become fact tiles. */
  mobile?: "title" | "subtitle" | "badge";
};
export type Filter<T> = { key: string; label: string; value: (row: T) => string | number } & (
  | { type: "select"; options: Option[]; /** Also shown as a pill in the toolbar on wide screens. */ pill?: boolean }
  | { type: "range"; input: "number" | "date" }
);
export type BulkAction = { label: string; variant?: Variant; onRun: (ids: string[]) => void };
type Filters = Record<string, string[]>;
type Sort = { by: string; dir: "asc" | "desc" };

const SIZES = [10, 25, 50];
const isSet = (v?: string[]) => !!v?.some(Boolean);
const clean = (f: Filters): Filters => Object.fromEntries(Object.entries(f).filter(([, v]) => isSet(v)));

function passes<T>(row: T, f: Filter<T>, picked?: string[]) {
  if (!picked || !isSet(picked)) return true;
  const v = f.value(row);
  if (f.type === "select") return picked.includes(String(v));
  const [min, max] = picked;
  return f.input === "number" ? (!min || +v >= +min) && (!max || +v <= +max) : (!min || v >= min) && (!max || v <= max);
}

/** Saved column choice, remembered in this browser. */
const CHANGED = "kakoi-columns";
function useHiddenColumns(name: string) {
  const raw = useSyncExternalStore(
    (cb) => { addEventListener(CHANGED, cb); return () => removeEventListener(CHANGED, cb); },
    () => { try { return localStorage.getItem(name) ?? ""; } catch { return ""; } },
    () => "",
  );
  const save = (keys: string[]) => { try { localStorage.setItem(name, keys.join()); } catch {} dispatchEvent(new Event(CHANGED)); };
  return [raw ? raw.split(",") : [], save] as const;
}

function saveCsv(name: string, lines: (string | number)[][]) {
  const esc = (v: string | number) => `"${(typeof v === "number" ? String(v) : v.replace(/^([=+\-@])/, "'$1")).replace(/"/g, '""')}"`;
  const url = URL.createObjectURL(new Blob([lines.map((l) => l.map(esc).join(",")).join("\n")], { type: "text/csv" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Long text ends in an ellipsis. The full text shows on hover, only when it is cut. */
function titleIfCut(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.title = el.scrollWidth > el.clientWidth + 1 ? el.innerText : "";
}

export function DataTable<T extends { id: string }>({ title, titleAs: Title = "h1", noun, rows, loading, columns, tabs, tabOf, filters = [], defaultSort, search, searchText, onClearSearch, actions, bulkActions, createLabel, onCreate }: {
  title: string; noun: string; rows: T[];
  /** "h2" when the page has its own heading. */
  titleAs?: "h1" | "h2";
  /** Shows placeholder rows in place of the data. */
  loading?: boolean;
  /** The first column stays pinned and can't be hidden. */
  columns: Column<T>[];
  tabs: readonly string[]; tabOf: (row: T) => string;
  filters?: Filter<T>[]; defaultSort: Sort;
  search: string; searchText: (row: T) => string; onClearSearch: () => void;
  actions: (row: T) => ReactNode; bulkActions: BulkAction[];
  createLabel: string; onCreate: () => void;
}) {
  const [tab, setTab] = useState("all");
  const [sort, setSort] = useState(defaultSort);
  const [applied, setApplied] = useState<Filters>({});
  const [size, setSize] = useState(SIZES[0]!);
  const [hidden, saveHidden] = useHiddenColumns(`kakoi-hidden:${title}`);

  // The page belongs to one view and ticks to one page of it: change either and they start over.
  const view = JSON.stringify([tab, search, applied, sort, size]);
  const [paged, setPaged] = useState({ view, page: 1 });
  const q = search.trim().toLowerCase();
  const found = rows.filter((r) => searchText(r).toLowerCase().includes(q) && filters.every((f) => passes(r, f, applied[f.key])));
  const counts = Object.fromEntries(["all", ...tabs].map((t) => [t, t === "all" ? found.length : found.filter((r) => tabOf(r) === t).length]));
  const by = columns.find((c) => c.key === sort.by) ?? columns[0]!;
  const list = found.filter((r) => tab === "all" || tabOf(r) === tab).sort((a, b) => {
    const x = by.value(a), y = by.value(b);
    return (x < y ? -1 : x > y ? 1 : 0) * (sort.dir === "asc" ? 1 : -1);
  });
  const pages = Math.max(1, Math.ceil(list.length / size));
  const page = Math.min(paged.view === view ? paged.page : 1, pages);
  const shown = list.slice((page - 1) * size, page * size);
  const ids = shown.map((r) => r.id);

  const scope = `${view}|${page}`;
  const [ticks, setTicks] = useState<{ scope: string; ids: string[] }>({ scope, ids: [] });
  const picked = ticks.scope === scope ? ids.filter((i) => ticks.ids.includes(i)) : [];
  const pick = (next: string[]) => setTicks({ scope, ids: next });
  const toggle = (id: string, on: boolean) => pick(on ? [...picked, id] : picked.filter((x) => x !== id));

  const cols = columns.filter((c, i) => i === 0 || !hidden.includes(c.key));
  const filtered = Object.keys(applied).length > 0;
  const setFilter = (key: string, v: string[]) => setApplied(clean({ ...applied, [key]: v }));
  const reset = () => { setApplied({}); setTab("all"); onClearSearch(); };
  const download = () => saveCsv(`${noun}.csv`, [cols.map((c) => c.header), ...list.map((r) => cols.map((c) => c.value(r)))]);

  const pageCheck = <Check checked={ids.length > 0 && picked.length === ids.length} mixed={picked.length > 0 && picked.length < ids.length} label="Select all on this page" onChange={(v) => pick(v ? ids : [])} />;
  const titleCol = cols.find((c) => c.mobile === "title") ?? cols[0]!, subCol = cols.find((c) => c.mobile === "subtitle" && c !== titleCol), badgeCol = cols.find((c) => c.mobile === "badge");
  const facts = cols.filter((c) => c !== titleCol && c !== subCol && c !== badgeCol).slice(0, 4);
  const pin = "sticky z-10 bg-card group-hover:bg-[color-mix(in_srgb,var(--muted)_50%,var(--card))] group-data-[state=selected]:bg-[color-mix(in_srgb,var(--primary)_7%,var(--card))]";
  const head = "sticky top-0 h-10 bg-muted whitespace-nowrap shadow-[inset_0_-1px_0_0_var(--border)]";

  return (
    <Tile className="flex flex-col gap-tile max-sm:rounded-none max-sm:!p-0 max-sm:border-0 max-sm:bg-transparent max-sm:shadow-none sm:min-h-[26rem] sm:flex-1">
      <div className="flex min-h-11 flex-none flex-wrap items-center gap-tile">
        {picked.length ? (
          <>
            <b className="mr-auto text-sm font-semibold" role="status">{picked.length} selected on this page</b>
            {bulkActions.map((a) => <Button key={a.label} variant={a.variant ?? "outline"} onClick={() => { a.onRun(picked); pick([]); }}>{a.label}</Button>)}
            <Button variant="ghost" onClick={() => pick([])}>Clear</Button>
          </>
        ) : (
          <>
            <Title className={cx(pageTitle, "mr-auto")}>{title}</Title>
            {filters.map((f) => f.type === "select" && f.pill && <span key={f.key} className="max-xl:hidden"><SearchableSelect multiple fieldLabel={f.label} placeholder="All" options={f.options} value={applied[f.key] ?? []} onChange={(v) => setFilter(f.key, v)} /></span>)}
            <FilterSheet filters={filters} applied={applied} onApply={(f) => setApplied(clean(f))} />
            <ViewMenu columns={columns} hidden={hidden} onSave={saveHidden} sort={sort} onSort={setSort} onDownload={download} />
            <Button icon={PlusSignIcon} onClick={onCreate}><span className="sm:hidden">New</span><span className="max-sm:hidden">{createLabel}</span></Button>
          </>
        )}
      </div>
      <div className="min-w-0 flex-none"><Segmented label={`${title} status`} options={["all", ...tabs]} value={tab} counts={counts} onChange={setTab} /></div>

      {filtered && (
        <div className="flex flex-none flex-wrap items-center gap-2">
          {filters.filter((f) => applied[f.key]).map((f) => {
            const v = applied[f.key]!;
            const text = `${f.label}: ${f.type === "select" ? v.map((x) => f.options.find((o) => o.value === x)?.label ?? x).join(", ") : v[0] && v[1] ? `${v[0]} – ${v[1]}` : v[0] ? `from ${v[0]}` : `up to ${v[1]}`}`;
            return (
              <span key={f.key} className="inline-flex h-8 max-w-64 items-center gap-1 rounded-full border border-border pr-1 pl-3 text-xs font-semibold max-lg:h-11 max-lg:pr-0">
                <span className="truncate">{text}</span>
                <button type="button" aria-label={`Remove ${text}`} onClick={() => setFilter(f.key, [])} className="grid size-6 flex-none place-items-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/35 max-lg:size-11"><Icon icon={Cancel01Icon} size={14} stroke={2} /></button>
              </span>
            );
          })}
          <button type="button" onClick={() => setApplied({})} className="h-8 rounded-full px-3 text-xs font-semibold text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/35 max-lg:h-11">Clear all</button>
        </div>
      )}

      {loading ? (
        <div role="status" aria-label={`Loading ${noun}`} className="min-h-64 flex-1 overflow-hidden">
          <div className="h-10 animate-pulse rounded-xl bg-muted max-sm:hidden" />
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="flex h-11 items-center gap-tile border-b border-border/45 px-3.5 max-sm:mb-tile max-sm:h-36 max-sm:animate-pulse max-sm:rounded-tile-sm max-sm:border-0 max-sm:bg-card">
              {["w-4", "w-1/5", "w-1/12", "w-1/6", "w-1/12", "w-1/6", "w-1/12"].map((w, j) => <span key={j} className={cx("h-3 animate-pulse rounded-full bg-muted max-sm:hidden", w, j > 0 && "mr-auto")} />)}
            </div>
          ))}
        </div>
      ) : !shown.length ? (
        <div className="flex min-h-64 flex-1 flex-col items-center justify-center gap-tile p-tile text-center max-sm:rounded-tile-sm max-sm:bg-card">
          <span className="grid size-16 place-items-center rounded-tile-sm bg-muted text-muted-foreground"><Icon icon={Search01Icon} size={24} /></span>
          <b className="text-base font-medium">No {noun} found</b>
          <p className="m-0 text-sm text-muted-foreground">{q || filtered || tab !== "all" ? "Try changing the filters or search." : "Create your first one to see it here."}</p>
          {q || filtered || tab !== "all" ? <Button variant="outline" onClick={reset}>Clear filters</Button> : <Button icon={PlusSignIcon} onClick={onCreate}>{createLabel}</Button>}
        </div>
      ) : (
        <>
          <div className="@container/table relative min-h-0 flex-1 max-sm:hidden">
            <div tabIndex={0} role="region" aria-label={`${title} table`} className="kakoi-table-scroll absolute inset-0 overflow-auto overscroll-contain rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/40">
              <table className="w-full border-separate border-spacing-0 text-sm">
                <thead><tr className="text-left text-[11px] font-semibold tracking-[0.05em] text-muted-foreground uppercase">
                  <th className={cx(head, "left-0 z-30 w-11 min-w-11 rounded-l-xl text-center")}>{pageCheck}</th>
                  {cols.map((c, i) => {
                    const on = sort.by === c.key;
                    return (
                      <th key={c.key} aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"} className={cx(head, "px-3.5", i === 0 ? "left-11 z-30" : "z-20")}>
                        <button type="button" onClick={() => setSort({ by: c.key, dir: on && sort.dir === "desc" ? "asc" : "desc" })} className="inline-flex min-h-9 items-center gap-1 rounded-lg font-semibold tracking-[0.05em] uppercase outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/35">
                          {c.header}<Icon icon={!on ? UnfoldMoreIcon : sort.dir === "asc" ? ArrowUp01Icon : ArrowDown01Icon} size={14} stroke={2} className={on ? "text-foreground" : "opacity-40"} />
                        </button>
                      </th>
                    );
                  })}
                  <th className={cx(head, "right-0 z-30 w-12 rounded-r-xl")}><span className="sr-only">Actions</span></th>
                </tr></thead>
                <tbody>{shown.map((r) => (
                  <tr key={r.id} data-state={picked.includes(r.id) ? "selected" : undefined} className="group hover:bg-muted/50 data-[state=selected]:bg-primary/[0.07] [&>td]:h-11 [&>td]:border-b [&>td]:border-border/45 [&>td]:whitespace-nowrap">
                    <td className={cx(pin, "left-0 text-center")}><Check checked={picked.includes(r.id)} label={`Select ${r.id}`} onChange={(v) => toggle(r.id, v)} /></td>
                    {cols.map((c, i) => <td key={c.key} className={cx("px-3.5", i === 0 && cx(pin, "left-11"))}><div className="max-w-[18rem] truncate" onMouseEnter={titleIfCut}>{c.cell(r)}</div></td>)}
                    <td className={cx(pin, "right-0 px-1.5 text-right shadow-pinned @min-[1000px]/table:shadow-none")}>{actions(r)}</td>
                  </tr>))}</tbody>
              </table>
            </div>
          </div>
          <div className="sm:hidden">
            {picked.length > 0 && <div className="mb-tile flex items-center gap-1 text-sm text-muted-foreground">{pageCheck}Select all on this page</div>}
            <ul className="m-0 list-none space-y-tile p-0">{shown.map((r) => (
              <li key={r.id} className={cx("rounded-tile-sm bg-card p-tile shadow-tile", picked.includes(r.id) ? "ring-2 ring-primary" : "ring-1 ring-edge")}>
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1"><div className="truncate text-base font-semibold">{titleCol.cell(r)}</div>{subCol && <div className="truncate text-sm text-muted-foreground">{subCol.cell(r)}</div>}</div>
                  {actions(r)}<Check checked={picked.includes(r.id)} label={`Select ${r.id}`} onChange={(v) => toggle(r.id, v)} />
                </div>
                {badgeCol && <div className="mt-tile">{badgeCol.cell(r)}</div>}
                {facts.length > 0 && <dl className="mt-tile mb-0 grid grid-cols-2 gap-tile">{facts.map((c) => <div key={c.key} className="min-w-0 rounded-2xl bg-muted/60 p-tile"><dt className="text-xs text-muted-foreground">{c.header}</dt><dd className="m-0 truncate text-sm font-medium">{c.cell(r)}</dd></div>)}</dl>}
              </li>))}</ul>
          </div>
        </>
      )}

      <div className="flex flex-none flex-wrap items-center justify-between gap-tile border-t border-border/45 pt-tile text-sm max-sm:rounded-tile-sm max-sm:border-0 max-sm:bg-card max-sm:p-tile">
        <span className="font-medium text-muted-foreground tabular-nums">{loading ? "Loading…" : list.length ? `Showing ${(page - 1) * size + 1} to ${(page - 1) * size + shown.length} of ${list.length} ${noun}` : "No results"}</span>
        <div className="flex items-center gap-tile max-sm:w-full max-sm:justify-between">
          <div className="flex items-center gap-2"><span className="text-xs font-semibold text-muted-foreground">Rows</span><SearchableSelect size="sm" aria-label="Rows per page" options={SIZES.map((n) => ({ value: String(n), label: String(n) }))} value={String(size)} onChange={(v) => setSize(+v)} /></div>
          <div className="flex items-center gap-1">
            <IconButton label="Previous page" icon={ArrowLeft01Icon} tip={false} disabled={page <= 1} onClick={() => setPaged({ view, page: page - 1 })} />
            <span className="min-w-14 text-center font-semibold tabular-nums">{page} / {pages}</span>
            <IconButton label="Next page" icon={ArrowRight01Icon} tip={false} disabled={loading || page >= pages} onClick={() => setPaged({ view, page: page + 1 })} />
          </div>
        </div>
      </div>
    </Tile>
  );
}

/** Side panel with every filter. Nothing changes until Apply. */
function FilterSheet<T>({ filters, applied, onApply }: { filters: Filter<T>[]; applied: Filters; onApply: (f: Filters) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Filters>({});
  const set = (key: string, v: string[]) => setDraft({ ...draft, [key]: v });
  const count = Object.keys(applied).length;
  const done = (f: Filters) => { onApply(f); setOpen(false); };
  return (
    <>
      <Button variant="outline" icon={FilterIcon} aria-label={count ? `Filters, ${count} active` : "Filters"} className="max-sm:min-w-11 max-sm:!px-3" onClick={() => { setDraft(applied); setOpen(true); }}>
        <span className="max-sm:sr-only">Filters</span>{count > 0 && <span className="min-w-5 rounded-full bg-primary px-1.5 text-center text-xs leading-5 text-primary-foreground tabular-nums">{count}</span>}
      </Button>
      <Dialog side open={open} onClose={() => setOpen(false)} title="Filters" text="Narrow the list, then apply.">
        <form className="flex flex-1 flex-col gap-tile" onSubmit={(e) => { e.preventDefault(); done(draft); }}>
          {filters.map((f) => f.type === "select" ? (
            <SelectField key={f.key} id={`filter-${f.key}`} label={f.label} multiple placeholder="All" options={f.options} value={draft[f.key] ?? []} onChange={(v) => set(f.key, v)} />
          ) : (
            <div key={f.key} className="grid grid-cols-2 gap-tile">
              <Field label={`${f.label} from`} type={f.input} value={draft[f.key]?.[0] ?? ""} onChange={(e) => set(f.key, [e.target.value, draft[f.key]?.[1] ?? ""])} />
              <Field label={`${f.label} to`} type={f.input} value={draft[f.key]?.[1] ?? ""} onChange={(e) => set(f.key, [draft[f.key]?.[0] ?? "", e.target.value])} />
            </div>
          ))}
          <div className="mt-auto grid grid-cols-2 gap-tile"><Button variant="outline" onClick={() => done({})}>Reset</Button><Button type="submit">Apply</Button></div>
        </form>
      </Dialog>
    </>
  );
}

/** Columns, sorting and download in one popover. Column changes apply on Save. */
function ViewMenu<T>({ columns, hidden, onSave, sort, onSort, onDownload }: { columns: Column<T>[]; hidden: string[]; onSave: (keys: string[]) => void; sort: Sort; onSort: (s: Sort) => void; onDownload: () => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(hidden);
  const choices = columns.slice(1);
  const shown = choices.filter((c) => !draft.includes(c.key)).length;
  const save = (keys: string[]) => { onSave(keys); setOpen(false); };
  const focus = "outline-none focus-visible:ring-2 focus-visible:ring-ring/35";
  return (
    <Popover.Root open={open} onOpenChange={(o) => { if (o) setDraft(hidden); setOpen(o); }}>
      <Popover.Trigger render={<Button variant="outline" icon={PreferenceHorizontalIcon} aria-label="View options" className="max-sm:w-11 max-sm:!px-0" />}><span className="max-sm:sr-only">View</span></Popover.Trigger>
      <Popover.Portal><Popover.Positioner align="end" sideOffset={6} collisionPadding={12} className="z-50">
        <Popover.Popup className={cx(popupClass, "flex max-h-(--available-height) w-[min(calc(100vw-1.5rem),26rem)] flex-col gap-tile !overflow-y-auto !rounded-tile-sm p-tile outline-none")}>
          <div className="flex items-center justify-between"><Popover.Title className="m-0 text-[15px] font-medium">View options</Popover.Title><Button variant="outline" icon={Download04Icon} onClick={() => { onDownload(); setOpen(false); }}>Download CSV</Button></div>
          <section className="rounded-popup bg-muted/55 p-tile">
            <div className="mb-tile flex justify-between text-sm"><b className="font-medium">Columns</b><span className="text-muted-foreground tabular-nums">{shown} of {choices.length} shown</span></div>
            <div className="grid grid-cols-2 gap-1">{choices.map((c) => {
              const on = !draft.includes(c.key);
              return <div key={c.key} className={cx("flex min-h-10 items-center rounded-xl pr-2 text-sm", on ? "bg-card shadow-[var(--shadow-card)]" : "text-muted-foreground")}><Check checked={on} label={`Show ${c.header}`} onChange={(v) => setDraft(v ? draft.filter((k) => k !== c.key) : [...draft, c.key])} /><span aria-hidden className="truncate">{c.header}</span></div>;
            })}</div>
            <div className="mt-tile grid grid-cols-2 gap-tile"><Button variant="outline" onClick={() => save([])}>Reset</Button><Button onClick={() => save(draft)}>Save columns</Button></div>
          </section>
          <section className="rounded-popup bg-muted/55 p-tile">
            <b className="mb-tile block text-sm font-medium">Sort by</b>
            <div className="flex flex-wrap gap-1.5">{columns.map((c) => <button key={c.key} type="button" aria-pressed={sort.by === c.key} onClick={() => onSort({ ...sort, by: c.key })} className={cx("h-9 rounded-full px-3.5 text-[13px] font-medium max-lg:h-11", focus, sort.by === c.key ? "bg-primary text-primary-foreground" : "bg-card hover:bg-card/70")}>{c.header}</button>)}</div>
            <div className="mt-tile grid grid-cols-2 gap-1 rounded-full bg-card p-1">{([["asc", "Ascending", ArrowUp01Icon], ["desc", "Descending", ArrowDown01Icon]] as const).map(([d, l, ic]) => <button key={d} type="button" aria-pressed={sort.dir === d} onClick={() => onSort({ ...sort, dir: d })} className={cx("flex h-8 items-center justify-center gap-1.5 rounded-full text-[13px] font-medium max-lg:h-11", focus, sort.dir === d ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}><Icon icon={ic} size={14} stroke={2} />{l}</button>)}</div>
          </section>
        </Popover.Popup>
      </Popover.Positioner></Popover.Portal>
    </Popover.Root>
  );
}

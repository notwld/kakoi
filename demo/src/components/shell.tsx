"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { type IconSvgElement } from "@hugeicons/react";
import { Analytics01Icon, Cancel01Icon, CursorPointer01Icon, DashboardSquare01Icon, Invoice01Icon, KanbanIcon, Login03Icon, Menu01Icon, PaintBoardIcon, PlusSignIcon, PuzzleIcon, Search01Icon, SidebarLeft01Icon, GridTableIcon } from "@hugeicons/core-free-icons";
import { addDays, countBy, INVOICES, type Invoice } from "@/lib/data";
import { Appearance } from "./appearance";
import { HeaderActions, PageName, useNotices } from "./header";
import { BranchedMenu, type MenuSection } from "./branched-menu";
import { SelectField } from "./select";
import { Button, cx, Dialog, Field, Icon, IconButton, Tip } from "./ui";

type App = { query: string; setQuery: (q: string) => void; invoices: Invoice[]; setInvoices: (f: (i: Invoice[]) => Invoice[]) => void; openNew: () => void };
const Ctx = createContext<App | null>(null);
export function useApp() { const a = useContext(Ctx); if (!a) throw new Error("useApp needs <Shell>"); return a; }

const NAV: MenuSection[] = [
  { title: "Workspace", items: [{ href: "/", label: "Overview", icon: DashboardSquare01Icon }, { href: "/projects", label: "Projects", icon: KanbanIcon }, { href: "/invoices", label: "Invoices", icon: Invoice01Icon }] },
  { title: "Design system", items: [
    { label: "Components", icon: PuzzleIcon, items: [{ href: "/components", label: "Basics", icon: CursorPointer01Icon }, { href: "/charts", label: "Charts", icon: Analytics01Icon }, { href: "/tables", label: "Tables", icon: GridTableIcon }] },
    { href: "/sign-in", label: "Log in", icon: Login03Icon },
  ] },
];

const side = "grid size-10 flex-none place-items-center rounded-full text-muted-foreground outline-none hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/35";

export function Shell({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [invoices, setInvoices] = useState(INVOICES);
  const [creating, setCreating] = useState(false);
  const [rail, setRail] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [theming, setTheming] = useState(false);
  const [searching, setSearching] = useState(false);
  const path = usePathname();
  const router = useRouter();
  const search = useRef<HTMLInputElement>(null), sideSearch = useRef<HTMLInputElement>(null);
  const main = useRef<HTMLElement>(null);
  const { notices, onRead } = useNotices();
  const actions = <HeaderActions notices={notices} onRead={onRead} onAppearance={() => setTheming(true)} onOpen={(n) => { onRead([n.id]); setQuery(n.find ?? ""); router.push(n.href); }} />;
  // The page scrolls smoothly, but a new page has to start at the top without gliding there.
  useLayoutEffect(() => { main.current?.scrollTo({ top: 0, behavior: "instant" }); }, [path]);
  /** Desktop searches in the sidebar, smaller screens in the top bar. Only one of the two inputs is on screen. */
  function openSearch() {
    if (matchMedia("(min-width: 1024px)").matches) setRail(false); else setSearching(true);
    requestAnimationFrame(() => (sideSearch.current?.offsetParent ? sideSearch : search).current?.focus());
  }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, select, dialog");
      if (((e.metaKey || e.ctrlKey) && e.key === "k") || (e.key === "/" && !typing)) { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") { setDrawer(false); setSearching(false); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  function submitSearch(e: FormEvent) { e.preventDefault(); if (path !== "/projects" && path !== "/tables") router.push("/invoices"); setSearching(false); }

  /** The collapsed sidebar keeps icons only. */
  const railNav = (
    <nav aria-label="Main" className="flex flex-col items-center gap-tile px-tile pb-tile">
      {NAV.map((g, i) => (
        <ul key={g.title} aria-label={g.title} className={cx("m-0 list-none space-y-1 p-0", i > 0 && "border-t border-sidebar-border pt-tile")}>
          {g.items.flatMap((it) => ("items" in it ? it.items : [it])).map((it) => (
            <li key={it.href}><Tip label={it.label} side="right">
              <Link href={it.href} aria-label={it.label} aria-current={path === it.href ? "page" : undefined} className={cx("grid size-12 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/35", path === it.href ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent")}><Icon icon={it.icon} size={22} stroke={2} /></Link>
            </Tip></li>
          ))}
        </ul>
      ))}
    </nav>
  );
  const dock = (href: string, label: string, icon: IconSvgElement) => (
    <Link href={href} aria-current={path === href ? "page" : undefined} className={cx("flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-xs", path === href ? "font-bold text-primary" : "text-foreground/75")}><Icon icon={icon} size={22} stroke={path === href ? 2 : 1.7} />{label}</Link>
  );
  const placeholder = path === "/projects" ? "Search tasks…" : path === "/tables" ? "Search customers…" : "Search invoices…";
  const brand = <><img src="/logo.svg" alt="" width={36} height={36} className="size-9" /><span className="leading-tight"><b className="block text-[0.95rem] font-semibold">Kakoi</b><span className="text-xs text-muted-foreground">Demo studio</span></span></>;

  return (
    <Ctx.Provider value={{ query, setQuery, invoices, setInvoices, openNew: () => setCreating(true) }}>
      <div className="app-frame fixed inset-0 flex h-dvh flex-col bg-card lg:flex-row">
        <header className="sticky top-0 z-40 flex h-[calc(4rem+env(safe-area-inset-top))] flex-none items-center gap-2 px-tile pt-[env(safe-area-inset-top)] lg:hidden">
          <span className="max-sm:hidden"><IconButton label="Open menu" icon={Menu01Icon} onClick={() => setDrawer(true)} /></span>
          <Link href="/" aria-label="Kakoi demo home" className="-mx-1 grid size-11 flex-none place-items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/35"><img src="/logo.svg" alt="" width={36} height={36} className="size-9" /></Link>
          <PageName path={path} compact />
          <form role="search" onSubmit={submitSearch} className={cx("h-11 items-center rounded-full border border-(--control-edge) bg-control focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/20 sm:relative sm:inset-auto sm:mx-auto sm:flex sm:w-full sm:max-w-[40rem] sm:flex-1", searching ? "absolute inset-x-3 top-2.5 z-30 flex" : "hidden")}>
            <Icon icon={Search01Icon} size={20} className="ml-4 text-muted-foreground" />
            <input ref={search} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search" placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent px-3 text-[0.95rem] outline-none focus-visible:ring-0 placeholder:text-muted-foreground" />
            {(query || searching) && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setSearching(false); }} className="mr-1 grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-muted"><Icon icon={Cancel01Icon} size={16} /></button>}
          </form>
          <div className="ml-auto flex items-center gap-1 sm:ml-0 sm:gap-2">
            <span className="sm:hidden"><IconButton label="Search" icon={Search01Icon} onClick={openSearch} /></span>
            {actions}
          </div>
        </header>

        {/* Desktop frame: one dark sidebar holds the logo, search and pages. The page is a panel beside it, with its own header. */}
        <aside className={cx("dark kakoi-rail relative z-30 hidden flex-none flex-col text-foreground transition-[width] duration-150 lg:flex", rail ? "w-[76px]" : "w-[16.25rem]")}>
          <div className={cx("flex flex-none items-center gap-tile p-tile", rail && "flex-col")}>
            <Link href="/" aria-label="Kakoi demo home" className={cx("flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/35", !rail && "mr-auto")}>{rail ? <img src="/logo.svg" alt="" width={36} height={36} className="size-9" /> : brand}</Link>
            <Tip label={rail ? "Expand sidebar" : "Collapse sidebar"} side={rail ? "right" : "bottom"}><button type="button" onClick={() => setRail(!rail)} aria-label={rail ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!rail} className={side}><Icon icon={SidebarLeft01Icon} size={20} /></button></Tip>
          </div>
          <div className={cx("mb-tile flex-none px-tile", rail && "grid place-items-center")}>
            {rail ? <Tip label="Search" side="right"><button type="button" aria-label="Open search" onClick={openSearch} className={side}><Icon icon={Search01Icon} size={20} /></button></Tip> : (
              <form role="search" onSubmit={submitSearch} className="flex h-10 items-center rounded-full border border-(--control-edge) bg-control focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/20">
                <Icon icon={Search01Icon} className="ml-3.5 text-muted-foreground" />
                <input ref={sideSearch} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search" placeholder={placeholder} className="h-full w-0 min-w-0 flex-1 bg-transparent px-2.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0" />
                {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="mr-1 grid size-8 flex-none place-items-center rounded-full text-muted-foreground hover:bg-muted"><Icon icon={Cancel01Icon} size={16} /></button>}
              </form>
            )}
          </div>
          <div className={cx("min-h-0 flex-1", !rail && "overflow-y-auto")}>{rail ? railNav : <BranchedMenu sections={NAV} path={path} />}</div>
          <div className={cx("flex-none border-t border-sidebar-border p-tile", rail && "grid place-items-center")}>
            <Tip label="Appearance" side="right" off={!rail} className={rail ? undefined : "w-full"}><button type="button" aria-label="Appearance" onClick={() => setTheming(true)} className={rail ? side : cx(side, "!flex h-10 w-full items-center gap-2.5 px-3 text-[15px]")}><Icon icon={PaintBoardIcon} size={20} />{!rail && "Appearance"}</button></Tip>
          </div>
        </aside>
        <div className="kakoi-canvas flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background sm:mx-tile sm:mb-tile sm:rounded-tile sm:ring-1 sm:ring-border/50 lg:my-1 lg:mr-1 lg:ml-0 lg:rounded-frame">
          <header className="relative z-20 flex h-[calc(2.5rem+var(--space))] flex-none items-center justify-between gap-tile px-tile pt-tile max-lg:hidden"><PageName path={path} />{actions}</header>
          <main ref={main} className="app-main flex min-h-0 min-w-0 flex-1 flex-col gap-[var(--page-gap)] overflow-y-auto overscroll-y-contain p-tile max-lg:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]">{children}</main>
        </div>

        {drawer ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button type="button" aria-label="Close menu" className="enter-fade absolute inset-0 bg-scrim" onClick={() => setDrawer(false)} />
            <div role="dialog" aria-modal="true" aria-label="Menu" className="enter-left kakoi-rail relative h-full w-[min(16.25rem,88vw)] overflow-y-auto rounded-r-tile bg-card/80 backdrop-blur-xl pt-[max(var(--space),env(safe-area-inset-top))]">
              <div className="mb-tile flex items-center gap-2.5 px-tile">{brand}<button autoFocus type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="ml-auto grid size-11 place-items-center rounded-full hover:bg-muted"><Icon icon={Cancel01Icon} /></button></div>
              <BranchedMenu sections={NAV} path={path} rowHeight={44} onNavigate={() => setDrawer(false)} />
            </div>
          </div>
        ) : (
          <nav aria-label="Dock" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex h-16 max-w-md items-center rounded-full border border-edge bg-card/95 px-2 shadow-dock backdrop-blur-md lg:hidden">
            {dock("/", "Home", DashboardSquare01Icon)}{dock("/projects", "Projects", KanbanIcon)}
            <button type="button" aria-label="New invoice" onClick={() => setCreating(true)} className="-mt-7 grid size-14 flex-none place-items-center rounded-full bg-primary text-primary-foreground ring-4 ring-background active:scale-95"><Icon icon={PlusSignIcon} size={26} stroke={2} /></button>
            {dock("/invoices", "Invoices", Invoice01Icon)}
            <button type="button" onClick={() => setDrawer(true)} className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-xs text-foreground/75"><Icon icon={Menu01Icon} size={22} stroke={1.7} />Menu</button>
          </nav>
        )}
        <Appearance open={theming} onClose={() => setTheming(false)} />
        <NewInvoice open={creating} onClose={() => setCreating(false)} onSave={(v) => { setInvoices((l) => [{ ...v, id: `INV-${Math.max(...l.map((i) => +i.id.slice(4))) + 1}` }, ...l]); setCreating(false); setQuery(""); router.push("/invoices"); }} />
      </div>
    </Ctx.Provider>
  );
}

type Draft = Omit<Invoice, "id">;
function NewInvoice({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (v: Draft) => void }) {
  return <Dialog open={open} onClose={onClose} title="New invoice" text="It is saved as a draft until you reload the page."><InvoiceForm onClose={onClose} onSave={onSave} /></Dialog>;
}

const PLAN_OPTIONS = ["Starter", "Pro", "Enterprise"].map((p) => ({ value: p, label: p }));
function InvoiceForm({ onClose, onSave }: { onClose: () => void; onSave: (v: Draft) => void }) {
  const { invoices } = useApp();
  const [customer, setCustomer] = useState<string | null>(null);
  const [plan, setPlan] = useState("Pro");
  const [errors, setErrors] = useState<{ customer?: string; amount?: string }>({});
  const known = countBy(invoices, (i) => i.customer).map(({ value, label }) => ({ value, label }));
  const pick = (c: string) => { setCustomer(c); setErrors({ ...errors, customer: undefined }); };
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const amount = Number(new FormData(e.currentTarget).get("amount"));
    const err = { customer: customer ? undefined : "Pick or add a customer.", amount: amount > 0 ? undefined : "Enter an amount above 0." };
    setErrors(err);
    if (!customer || err.amount) return;
    const now = new Date(), issued = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    onSave({ customer, amount, plan, status: "draft", owner: "Alex Kim", issued, due: addDays(issued, 30) });
  }
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-tile">
      <SelectField id="new-customer" label="Customer" placeholder="Select a customer" searchPlaceholder="Search customers…" createLabel="Create new customer" error={errors.customer} value={customer} onChange={pick} onCreate={pick}
        options={customer && !known.some((o) => o.value === customer) ? [...known, { value: customer, label: customer }] : known} />
      <div className="grid gap-tile sm:grid-cols-2">
        <Field label="Amount (USD)" name="amount" inputMode="decimal" placeholder="2180" error={errors.amount} />
        <SelectField id="new-plan" label="Plan" options={PLAN_OPTIONS} value={plan} onChange={setPlan} />
      </div>
      <div className="flex flex-col-reverse gap-tile sm:flex-row sm:justify-end"><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit">Create draft</Button></div>
    </form>
  );
}

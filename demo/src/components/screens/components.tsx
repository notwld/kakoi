"use client";
import { useState, type ReactNode } from "react";
import { Copy01Icon, Delete02Icon, Download04Icon, MoreHorizontalIcon, PencilEdit02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { countBy, INVOICES } from "@/lib/data";
import { SearchableSelect, SelectField, type Option } from "../select";
import { Badge, Button, Check, Dialog, Field, IconButton, Menu, MenuItem, pageTitle, Panel, Segmented, Switch, Tile } from "../ui";

const PEOPLE = countBy(INVOICES, (i) => i.owner), CUSTOMERS = countBy(INVOICES, (i) => i.customer);

const SWATCHES = ["background", "card", "muted", "foreground", "primary", "inverted", "success", "warning", "danger", "info"];
const Row = ({ label, children }: { label: string; children: ReactNode }) => <div className="mb-tile last:mb-0"><p className="mt-0 mb-tile text-sm font-medium text-foreground/75">{label}</p><div className="flex flex-wrap items-center gap-tile">{children}</div></div>;

export function Components() {
  const [tab, setTab] = useState<"Overview" | "Activity" | "Members">("Overview");
  const [check, setCheck] = useState(true);
  const [notify, setNotify] = useState(true);
  const [pub, setPub] = useState(false);
  const [owner, setOwner] = useState<string | null>(null);
  const [customer, setCustomer] = useState<string | null>(null);
  const [customers, setCustomers] = useState<Option[]>(CUSTOMERS);
  const addCustomer = (name: string) => setCustomers((l) => [{ value: name, label: name }, ...l]);
  const [team, setTeam] = useState(["Blue Harbor", "Fieldnote", "Kestrel AI"]);
  const [owners, setOwners] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Tile className="flex-none"><h1 className={pageTitle}>Components</h1><p className="mt-1 mb-0 text-sm text-muted-foreground">Buttons, fields and states built from the skill&apos;s recipes.</p></Tile>
      <div className="grid grid-cols-1 gap-[var(--page-gap)] md:grid-cols-2 xl:grid-cols-3">
        <Panel title="Colors" className="md:col-span-2 xl:col-span-3"><ul className="m-0 grid list-none grid-cols-2 gap-tile p-0 sm:grid-cols-5 xl:grid-cols-10">{SWATCHES.map((s) => <li key={s} className="text-sm font-medium"><span className="mb-1.5 block h-14 rounded-2xl border border-border-strong" style={{ background: `var(--${s})` }} /><span className="capitalize">{s}</span></li>)}</ul></Panel>
        <Panel title="Searchable dropdown" className="md:col-span-2 xl:col-span-3"><div className="grid gap-tile md:grid-cols-3">
          <SelectField id="many" label="Pick several" multiple placeholder="Select customers" searchPlaceholder="Search customers…" createLabel="Create new customer" options={customers} value={team} onChange={setTeam} onCreate={(name) => { addCustomer(name); setTeam([...team, name]); }} />
          <SelectField id="one" label="Pick one" placeholder="Select a customer" searchPlaceholder="Search customers…" createLabel="Create new customer" options={customers} value={customer} onChange={setCustomer} onCreate={(name) => { addCustomer(name); setCustomer(name); }} />
          <div className="flex min-w-0 flex-col items-start gap-1.5"><span className="text-sm font-medium">Toolbar pill</span><SearchableSelect multiple fieldLabel="Owner" placeholder="All" searchPlaceholder="Search people…" options={PEOPLE} value={owners} onChange={setOwners} /></div>
        </div></Panel>
        <Panel title="Buttons">
          <Row label="Variants"><Button icon={PlusSignIcon}>New project</Button><Button variant="outline" icon={Download04Icon}>Export</Button><Button variant="ghost">Cancel</Button><Button variant="inverted">Dark</Button><Button variant="destructive">Delete</Button></Row>
          <Row label="Disabled and icon"><Button disabled>Saving…</Button><IconButton label="Copy" icon={Copy01Icon} /><Menu align="start" trigger={<IconButton icon={MoreHorizontalIcon} label="More actions" />}><MenuItem icon={PencilEdit02Icon}>Edit</MenuItem><MenuItem icon={Copy01Icon}>Duplicate</MenuItem><MenuItem icon={Delete02Icon} danger>Delete</MenuItem></Menu></Row>
        </Panel>
        <Panel title="Fields"><div className="flex flex-col gap-tile"><Field label="Project name" defaultValue="Atlas redesign" /><SelectField id="owner" label="Owner" placeholder="Pick a person" searchPlaceholder="Search people…" hint="They get an email when it changes." options={PEOPLE} value={owner} onChange={setOwner} /><Field label="Budget" defaultValue="-20" error="Enter an amount above 0." /></div></Panel>
        <Panel title="Selection">
          <Row label="Segmented"><Segmented label="Section" options={["Overview", "Activity", "Members"] as const} value={tab} onChange={setTab} /></Row>
          <Row label="Checkbox"><Check checked={check} onChange={setCheck} label="Example checkbox" /><Check checked={false} mixed onChange={() => setCheck(true)} label="Partly selected example" /></Row>
          <Switch label="Notify the team" checked={notify} onChange={setNotify} /><Switch label="Make public" checked={pub} onChange={setPub} />
        </Panel>
        <Panel title="Status"><Row label="Badges"><Badge tone="success">Paid</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Overdue</Badge><Badge tone="info">In review</Badge><Badge tone="brand">Beta</Badge><Badge>Draft</Badge></Row></Panel>
        <Panel title="Dialog"><p className="mt-0 mb-tile text-sm text-muted-foreground">Centered on desktop, a bottom sheet on phones.</p><Button variant="outline" onClick={() => setOpen(true)}>Open dialog</Button></Panel>
        <Panel title="Type"><p className="m-0 text-[2rem] leading-tight font-medium tracking-title">Heading, medium</p><p className="mt-tile mb-0 text-base">Body text is regular weight, 15px on desktop and 16px on phones.</p><p className="mt-tile mb-0 text-sm text-muted-foreground">Secondary text, 1,234.56</p></Panel>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Archive project?" text="It moves to the archive. You can restore it any time."><div className="flex flex-col-reverse gap-tile sm:flex-row sm:justify-end"><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Archive</Button></div></Dialog>
    </>
  );
}

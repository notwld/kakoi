"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Delete02Icon, Invoice01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons";
import { customersOf, day, usd, type Customer } from "@/lib/data";
import { DataTable, type Column, type Filter } from "../data-table";
import { useApp } from "../shell";
import { Badge, Icon, Menu, MenuItem, pageTitle, rowMenuClass, Segmented, Tile } from "../ui";

const STATES = ["Data", "Loading", "Empty"] as const;
const STANDINGS = ["active", "overdue"] as const;
const COLUMNS: Column<Customer>[] = [
  { key: "name", header: "Customer", mobile: "title", value: (r) => r.name, cell: (r) => <span className="font-semibold">{r.name}</span> },
  { key: "plan", header: "Plan", mobile: "subtitle", value: (r) => r.plan, cell: (r) => r.plan },
  { key: "standing", header: "Standing", mobile: "badge", value: (r) => r.standing, cell: (r) => <Badge tone={r.standing === "overdue" ? "danger" : "success"}>{r.standing}</Badge> },
  { key: "owner", header: "Owner", value: (r) => r.owner, cell: (r) => r.owner },
  { key: "count", header: "Invoices", value: (r) => r.count, cell: (r) => <span className="tabular-nums">{r.count}</span> },
  { key: "billed", header: "Billed", value: (r) => r.billed, cell: (r) => <span className="tabular-nums">{usd(r.billed)}</span> },
  { key: "last", header: "Last invoice", value: (r) => r.last, cell: (r) => <span className="tabular-nums">{day(r.last)}</span> },
];
const options = (rows: Customer[], of: (r: Customer) => string) => [...new Set(rows.map(of))].sort().map((v) => ({ value: v, label: v }));

export function Tables() {
  const { query, setQuery, invoices, openNew } = useApp();
  const router = useRouter();
  const [state, setState] = useState<(typeof STATES)[number]>("Data");
  const [removed, setRemoved] = useState<string[]>([]);
  const customers = customersOf(invoices).filter((c) => !removed.includes(c.id));
  const remove = (ids: string[]) => setRemoved((l) => [...l, ...ids]);
  const filters: Filter<Customer>[] = [
    { key: "plan", label: "Plan", type: "select", pill: true, value: (r) => r.plan, options: options(customers, (r) => r.plan) },
    { key: "owner", label: "Owner", type: "select", pill: true, value: (r) => r.owner, options: options(customers, (r) => r.owner) },
    { key: "billed", label: "Billed", type: "range", input: "number", value: (r) => r.billed },
  ];
  return (
    <>
      <Tile className="flex flex-none flex-wrap items-center justify-between gap-tile">
        <div><h1 className={pageTitle}>Tables</h1><p className="mt-1 mb-0 text-sm text-muted-foreground">Sort, filter, pick columns and act on many rows.</p></div>
        <Segmented label="Table state" options={STATES} value={state} onChange={setState} />
      </Tile>
      <DataTable title="Customers" titleAs="h2" noun="customers" loading={state === "Loading"} rows={state === "Empty" ? [] : customers} columns={COLUMNS} tabs={STANDINGS} tabOf={(r) => r.standing} filters={filters} defaultSort={{ by: "billed", dir: "desc" }}
        search={query} searchText={(r) => `${r.name} ${r.plan} ${r.owner}`} onClearSearch={() => setQuery("")} createLabel="New invoice" onCreate={openNew}
        bulkActions={[{ label: "Delete", variant: "destructive", onRun: remove }]}
        actions={(r) => (
          <Menu trigger={<button type="button" aria-label={`Actions for ${r.name}`} className={rowMenuClass}><Icon icon={MoreHorizontalIcon} /></button>}>
            <MenuItem icon={Invoice01Icon} navigates onClick={() => { setQuery(r.name); router.push("/invoices"); }}>View invoices</MenuItem>
            <MenuItem icon={Delete02Icon} danger onClick={() => remove([r.id])}>Delete</MenuItem>
          </Menu>
        )} />
    </>
  );
}

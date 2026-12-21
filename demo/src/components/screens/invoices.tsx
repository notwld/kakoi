"use client";
import { Delete02Icon, MoreHorizontalIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { countBy, day, STATUSES, usd, type Invoice } from "@/lib/data";
import { DataTable, type Column, type Filter } from "../data-table";
import { useApp } from "../shell";
import { Badge, Icon, Menu, MenuItem, rowMenuClass, STATUS_TONE } from "../ui";

export const COLUMNS: Column<Invoice>[] = [
  { key: "id", header: "Invoice", mobile: "subtitle", value: (r) => r.id, cell: (r) => <span className="font-semibold tabular-nums">{r.id}</span> },
  { key: "customer", header: "Customer", mobile: "title", value: (r) => r.customer, cell: (r) => r.customer },
  { key: "plan", header: "Plan", value: (r) => r.plan, cell: (r) => r.plan },
  { key: "owner", header: "Owner", value: (r) => r.owner, cell: (r) => r.owner },
  { key: "amount", header: "Amount", value: (r) => r.amount, cell: (r) => <span className="tabular-nums">{usd(r.amount)}</span> },
  { key: "status", header: "Status", mobile: "badge", value: (r) => r.status, cell: (r) => <Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge> },
  { key: "issued", header: "Issued", value: (r) => r.issued, cell: (r) => <span className="tabular-nums">{day(r.issued)}</span> },
  { key: "due", header: "Due", value: (r) => r.due, cell: (r) => <span className="tabular-nums">{day(r.due)}</span> },
];

export function Invoices() {
  const { query, setQuery, invoices, setInvoices, openNew } = useApp();
  const remove = (ids: string[]) => setInvoices((l) => l.filter((r) => !ids.includes(r.id)));
  const markPaid = (ids: string[]) => setInvoices((l) => l.map((r) => (ids.includes(r.id) ? { ...r, status: "paid" } : r)));
  const filters: Filter<Invoice>[] = [
    { key: "customer", label: "Customer", type: "select", pill: true, value: (r) => r.customer, options: countBy(invoices, (r) => r.customer) },
    { key: "plan", label: "Plan", type: "select", pill: true, value: (r) => r.plan, options: countBy(invoices, (r) => r.plan) },
    { key: "owner", label: "Owner", type: "select", value: (r) => r.owner, options: countBy(invoices, (r) => r.owner) },
    { key: "amount", label: "Amount", type: "range", input: "number", value: (r) => r.amount },
    { key: "issued", label: "Issued", type: "range", input: "date", value: (r) => r.issued },
  ];
  return (
    <DataTable title="All invoices" noun="invoices" rows={invoices} columns={COLUMNS} tabs={STATUSES} tabOf={(r) => r.status} filters={filters} defaultSort={{ by: "issued", dir: "desc" }}
      search={query} searchText={(r) => `${r.id} ${r.customer} ${r.plan} ${r.owner}`} onClearSearch={() => setQuery("")} createLabel="New invoice" onCreate={openNew}
      bulkActions={[{ label: "Mark paid", onRun: markPaid }, { label: "Delete", variant: "destructive", onRun: remove }]}
      actions={(r) => (
        <Menu trigger={<button type="button" aria-label={`Actions for ${r.id}`} className={rowMenuClass}><Icon icon={MoreHorizontalIcon} /></button>}>
          <MenuItem icon={Tick02Icon} disabled={r.status === "paid"} onClick={() => markPaid([r.id])}>Mark as paid</MenuItem>
          <MenuItem icon={Delete02Icon} danger onClick={() => remove([r.id])}>Delete</MenuItem>
        </Menu>
      )} />
  );
}

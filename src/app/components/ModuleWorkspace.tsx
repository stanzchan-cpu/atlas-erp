"use client";

import { FormEvent, useMemo, useState } from "react";

type ModuleConfig = {
  title: string;
  description: string;
  action: string;
  columns: string[];
  fields: string[];
  rows: Record<string, string>[];
};

const modules: Record<string, ModuleConfig> = {
  sales: {
    title: "Sales orders",
    description: "Manage customer orders and fulfillment.",
    action: "Create order",
    columns: ["Order", "Customer", "Amount", "Status", "Date"],
    fields: ["Order", "Customer", "Amount", "Status", "Date"],
    rows: [
      { Order: "#ORD-1048", Customer: "Northstar Labs", Amount: "$4,250", Status: "Shipped", Date: "Dec 28" },
      { Order: "#ORD-1047", Customer: "Meridian Co.", Amount: "$2,810", Status: "Processing", Date: "Dec 28" },
      { Order: "#ORD-1046", Customer: "Vertex Systems", Amount: "$6,120", Status: "Delivered", Date: "Dec 27" },
      { Order: "#ORD-1045", Customer: "Brightline Inc.", Amount: "$1,940", Status: "Pending", Date: "Dec 27" },
    ],
  },
  inventory: {
    title: "Inventory",
    description: "Monitor products, quantities, and reorder levels.",
    action: "Add product",
    columns: ["SKU", "Product", "Category", "In stock", "Unit price"],
    fields: ["SKU", "Product", "Category", "In stock", "Unit price"],
    rows: [
      { SKU: "SKU-1001", Product: "Wireless Headphones", Category: "Electronics", "In stock": "124", "Unit price": "$89.00" },
      { SKU: "SKU-1002", Product: "USB-C Dock", Category: "Accessories", "In stock": "18", "Unit price": "$129.00" },
      { SKU: "SKU-1003", Product: "Laptop Stand", Category: "Accessories", "In stock": "7", "Unit price": "$54.00" },
      { SKU: "SKU-1004", Product: "Webcam Pro", Category: "Electronics", "In stock": "0", "Unit price": "$99.00" },
    ],
  },
  purchasing: {
    title: "Purchasing",
    description: "Track purchase orders and supplier deliveries.",
    action: "New purchase order",
    columns: ["PO number", "Supplier", "Total", "Status", "Expected"],
    fields: ["PO number", "Supplier", "Total", "Status", "Expected"],
    rows: [
      { "PO number": "PO-2081", Supplier: "Apex Components", Total: "$8,400", Status: "Pending", Expected: "Jan 04" },
      { "PO number": "PO-2080", Supplier: "Global Office Supply", Total: "$2,160", Status: "In transit", Expected: "Jan 02" },
      { "PO number": "PO-2079", Supplier: "Apex Components", Total: "$5,780", Status: "Received", Expected: "Dec 26" },
    ],
  },
  customers: {
    title: "Customers",
    description: "View and manage your customer relationships.",
    action: "Add customer",
    columns: ["Customer", "Email", "Company", "Orders", "Lifetime value"],
    fields: ["Customer", "Email", "Company", "Orders", "Lifetime value"],
    rows: [
      { Customer: "Avery Morgan", Email: "avery@northstar.example", Company: "Northstar Labs", Orders: "12", "Lifetime value": "$24,850" },
      { Customer: "Riley Chen", Email: "riley@meridian.example", Company: "Meridian Co.", Orders: "8", "Lifetime value": "$16,420" },
      { Customer: "Sam Patel", Email: "sam@vertex.example", Company: "Vertex Systems", Orders: "6", "Lifetime value": "$12,100" },
    ],
  },
  accounting: {
    title: "Accounting",
    description: "Keep track of invoices, bills, and payment status.",
    action: "Create invoice",
    columns: ["Reference", "Description", "Contact", "Amount", "Status"],
    fields: ["Reference", "Description", "Contact", "Amount", "Status"],
    rows: [
      { Reference: "INV-3018", Description: "December services", Contact: "Northstar Labs", Amount: "$4,250", Status: "Paid" },
      { Reference: "INV-3017", Description: "Hardware order", Contact: "Meridian Co.", Amount: "$2,810", Status: "Due" },
      { Reference: "BILL-0892", Description: "Office supplies", Contact: "Global Office Supply", Amount: "$680", Status: "Scheduled" },
    ],
  },
  team: {
    title: "Team",
    description: "People who have access to this workspace.",
    action: "Invite teammate",
    columns: ["Name", "Email", "Role", "Status"],
    fields: ["Name", "Email", "Role", "Status"],
    rows: [
      { Name: "Jordan Diaz", Email: "jordan@atlas.example", Role: "Administrator", Status: "Active" },
      { Name: "Taylor Reed", Email: "taylor@atlas.example", Role: "Sales", Status: "Active" },
      { Name: "Casey Kim", Email: "casey@atlas.example", Role: "Inventory", Status: "Invited" },
    ],
  },
  settings: {
    title: "Settings",
    description: "Workspace preferences and company information.",
    action: "Save settings",
    columns: ["Setting", "Current value"],
    fields: ["Setting", "Current value"],
    rows: [
      { Setting: "Workspace name", "Current value": "Atlas ERP" },
      { Setting: "Base currency", "Current value": "USD — US Dollar" },
      { Setting: "Timezone", "Current value": "America/Los_Angeles" },
    ],
  },
};

export default function ModuleWorkspace({ module }: { module: string }) {
  const config = modules[module];
  const [rows, setRows] = useState(config.rows);
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredRows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? rows.filter((row) => Object.values(row).some((value) => value.toLowerCase().includes(needle))) : rows;
  }, [query, rows]);

  function addRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const record = Object.fromEntries(config.fields.map((field) => [field, String(values.get(field) ?? "").trim()]));
    setRows((current) => [record, ...current]);
    setDialogOpen(false);
  }

  return (
    <>
      <header className="topbar">
        <div><p className="eyebrow">Workspace / Modules</p><h1>{config.title}</h1></div>
        <div className="top-actions">
          <label className="search"><span aria-hidden="true">⌕</span><input aria-label={`Search ${config.title.toLowerCase()}`} placeholder="Search..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <button className="primary-button" onClick={() => setDialogOpen(true)}>+ {config.action}</button>
        </div>
      </header>

      <section className="panel module-panel">
        <div className="panel-head"><div><h2>{config.title}</h2><p>{config.description}</p></div><span className="record-count">{filteredRows.length} records</span></div>
        <div className="table-wrap">
          <table><thead><tr>{config.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
            <tbody>{filteredRows.map((row, index) => (
              <tr key={`${row[config.columns[0]]}-${index}`}>{config.columns.map((column) => <td key={column}>{row[column]}</td>)}</tr>
            ))}</tbody>
          </table>
          {filteredRows.length === 0 && <p className="empty-state">No matching records. Try another search or add a new record.</p>}
        </div>
        <p className="demo-note">Sample data for preview. New entries are temporary and reset when you refresh.</p>
      </section>

      {dialogOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialogOpen(false); }}>
          <section aria-labelledby="record-dialog-title" aria-modal="true" className="record-dialog" role="dialog">
            <div className="panel-head"><div><h2 id="record-dialog-title">{config.action}</h2><p>Add a record to this preview.</p></div><button aria-label="Close dialog" className="dialog-close" onClick={() => setDialogOpen(false)}>×</button></div>
            <form onSubmit={addRecord}>
              {config.fields.map((field) => <label className="form-field" key={field}>{field}<input name={field} required placeholder={field} /></label>)}
              <div className="dialog-actions"><button className="secondary-button" onClick={() => setDialogOpen(false)} type="button">Cancel</button><button className="primary-button" type="submit">Save record</button></div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

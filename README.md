# Atlas ERP

Atlas ERP is being built as a multi-company manufacturing ERP for CNC machining, sheet-metal fabrication, automation, and machine assembly.

## Development

Requirements: Node.js 20+, Docker, and Docker Compose.

```bash
npm ci
cp .env.example .env
npm run db:up
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The migration creates a starter company, a main site, and the Sales, Planning, Purchasing, Production, Logistics & Warehouse, Engineering, Finance, and Quality departments. Set up real users and credentials before exposing any deployment.

## Manufacturing foundation

The PostgreSQL/Prisma schema now includes:

- Multiple companies and sites, with company-level customer, vendor, and product catalogs.
- Department, role, permission, and per-user company/site/department assignment records; permission actions include view, create, edit, delete, approve, and master-data management.
- Admin-configurable approval policies with ordered steps, approver roles, and amount bands.
- Product planning strategies for make-to-stock, make-to-order, and engineer-to-order.
- Sales quotes and orders, product BOM revisions, routings, work centers and work orders.
- Site-level inventory balances and movements, purchase orders, shipments, sales invoices, tax codes, accounts, and journal entries.
- Malaysian defaults (MY country code and MYR base currency); tax codes remain company-configurable rather than hardcoding rates.

## Current status

The dashboard and module pages are still a UI preview using sample data. They do not yet read or write these database records, authenticate users, enforce permissions, execute approval workflows, or post finance/inventory transactions. Do not use the preview for production records. The next implementation step is the secure sign-in and administrator setup flow, followed by database-backed master data and sales-to-production workflows.

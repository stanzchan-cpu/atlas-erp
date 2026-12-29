"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["grid", "Overview", "/"],
  ["cart", "Sales", "/sales"],
  ["box", "Inventory", "/inventory"],
  ["truck", "Purchasing", "/purchasing"],
  ["users", "Customers", "/customers"],
  ["wallet", "Accounting", "/accounting"],
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    cart: "M3 3h2l2.4 11h9.8l2.4-7H6 M9 18h.01 M17 18h.01",
    box: "M3 7l9-4 9 4-9 4z M3 7v10l9 4 9-4V7 M12 11v10",
    truck: "M3 6h11v10H3z M14 10h4l3 3v3h-7z M7 19h.01 M17 19h.01",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    wallet: "M20 7V5H4a2 2 0 0 0 0 4h16v10H4a2 2 0 0 1-2-2V7 M16 14h.01",
  };

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name].split(" M").map((part, i) => <path key={i} d={i === 0 ? part : `M${part}`} />)}
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link className="brand" href="/">
        <span className="brand-mark">A</span><span>Atlas</span>
      </Link>
      <nav className="nav" aria-label="Main navigation">
        {items.map(([icon, label, href]) => (
          <Link className={`nav-item ${pathname === href ? "active" : ""}`} href={href} key={href}>
            <Icon name={icon} /><span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <Link className={`nav-item ${pathname === "/team" ? "active" : ""}`} href="/team"><Icon name="users" /><span>Team</span></Link>
        <Link className={`nav-item ${pathname === "/settings" ? "active" : ""}`} href="/settings"><Icon name="grid" /><span>Settings</span></Link>
        <div className="profile"><div className="avatar">JD</div><div><strong>Jordan Diaz</strong><small>Administrator</small></div></div>
      </div>
    </aside>
  );
}

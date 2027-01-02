"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Bell, User, Menu, ChevronRight, LogOut, type LucideIcon } from "lucide-react";
import { NAV, type Role } from "@/lib/nav";

const clay = "rounded-3xl bg-card shadow-clay";

export function AppShell({ role, onLogout, children }: { role: Role; onLogout?: () => void; children: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen md:flex">
      <header className="flex items-center justify-between bg-forest p-4 text-card md:hidden">
        <b className="flex items-center gap-2"><Image src="/cashiconnect-logo.png" alt="" width={60} height={40} className="h-10 w-[60px] object-contain" />cashiConnect</b>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Menu /></button>
      </header>
      <aside className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 bg-forest p-4 text-card shadow-clay md:flex md:w-[260px] md:shrink-0 md:rounded-r-3xl`}>
        <div className="mb-4 hidden items-center gap-2 text-xl font-bold md:flex"><Image src="/cashiconnect-logo.png" alt="" width={84} height={56} className="h-14 w-[84px] object-contain" />cashiConnect</div>
        {NAV[role].map((i) => (
          <Link key={i.href} href={i.href} onClick={() => setOpen(false)}
            className={`flex items-center justify-between rounded-full px-4 py-2.5 font-semibold ${path === i.href ? "bg-lime text-deep shadow-clay" : ""}`}>
            {i.label}<ChevronRight className="size-4 opacity-50" />
          </Link>
        ))}
        <button onClick={onLogout} className="mt-auto flex gap-2 px-4 py-3 font-semibold"><LogOut className="size-4" />Log out</button>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-[18px] p-4 md:p-6">
        <div className="flex justify-end gap-3">
          <span className={`${clay} grid size-11 place-items-center`}><Bell className="size-5" /></span>
          <Link href="/account" aria-label="Account" className={`${clay} grid size-11 place-items-center bg-mint`}><User className="size-5" /></Link>
        </div>
        {children}
      </main>
    </div>
  );
}
export const PageHeader = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div><h1 className="text-3xl font-bold">{title}</h1><p className="text-muted">{subtitle}</p></div>{action}
  </div>
);
export const Card = ({ title, className = "", children }: { title?: string; className?: string; children: ReactNode }) => (
  <section className={`${clay} p-5 ${className}`}>{title && <h2 className="mb-4 text-[17px] font-bold">{title}</h2>}{children}</section>
);
export const StatCard = ({ icon: Icon, label, value, highlight }: { icon: LucideIcon; label: string; value: ReactNode; highlight?: boolean }) => (
  <div className={`${clay} flex items-center gap-4 p-5 ${highlight ? "!bg-mint" : ""}`}>
    <Icon className="size-9 text-leaf" /><div><p className="font-semibold">{label}</p><p className="text-3xl font-bold">{value}</p></div>
  </div>
);
const variants = { primary: "bg-forest text-card", accent: "bg-lime text-deep", secondary: "bg-card text-ink", danger: "bg-danger text-card" };
export const Button = ({ variant = "primary", loading, className = "", children, disabled, ...p }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; loading?: boolean }) => (
  <button {...p} disabled={disabled || loading} className={`rounded-full px-5 py-2.5 font-semibold shadow-clay active:shadow-press disabled:opacity-60 ${variants[variant]} ${className}`}>
    {loading ? "Please wait…" : children}
  </button>
);
type F = { label: string; error?: string };
const input = "w-full rounded-2xl bg-cream px-4 py-3 font-normal shadow-press";
const Field = ({ label, error, children }: F & { children: ReactNode }) => (
  <label className="flex flex-col gap-1.5 font-semibold">{label}{children}{error && <span className="text-xs text-danger">{error}</span>}</label>
);
export const Input = ({ label, error, ...p }: F & InputHTMLAttributes<HTMLInputElement>) => <Field label={label} error={error}><input {...p} className={input} /></Field>;
export const Select = ({ label, error, ...p }: F & SelectHTMLAttributes<HTMLSelectElement>) => <Field label={label} error={error}><select {...p} className={input} /></Field>;
export const Textarea = ({ label, error, ...p }: F & TextareaHTMLAttributes<HTMLTextAreaElement>) => <Field label={label} error={error}><textarea rows={4} {...p} className={input} /></Field>;

const good = ["active","approved","verified","available","accepted","success","paid","confirmed","resolved","completed"];
const bad = ["rejected","failed","suspended","cancelled"];
export const Badge = ({ status }: { status: string }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${good.includes(status) ? "bg-mint text-deep" : bad.includes(status) ? "bg-danger/15 text-danger" : "bg-cream text-warn"}`}>{status}</span>
);
export function DataTable({ columns, rows }: { columns: string[]; rows: { id: string | number; cells: ReactNode[] }[] }) {
  return (
    <Card>
      <table className="w-full text-left max-md:block">
        <thead className="max-md:hidden"><tr>{columns.map((c) => <th key={c} className="p-3 text-xs text-muted">{c}</th>)}</tr></thead>
        <tbody className="max-md:block">{rows.map((r) => (
          <tr key={r.id} className="border-t border-mint max-md:mb-3 max-md:block">{r.cells.map((c, i) => (
            <td key={i} className="p-3 max-md:flex max-md:justify-between max-md:gap-3 max-md:py-1"><span className="text-muted md:hidden">{columns[i]}</span>{c}</td>
          ))}</tr>
        ))}</tbody>
      </table>
    </Card>
  );
}
export const Progress = ({ value }: { value: number }) => (
  <div role="progressbar" aria-valuenow={value} className="h-2.5 rounded-full bg-cream shadow-press">
    <div className="h-full rounded-full bg-gradient-to-r from-leaf to-lime" style={{ width: `${Math.min(value, 100)}%` }} />
  </div>
);
export const BarChart = ({ data }: { data: { label: string; value: number }[] }) => {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex h-56 items-end gap-3">{data.map((d) => (
      <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2" title={`${d.label}: ${d.value}`}>
        <div className="w-full max-w-9 rounded-lg bg-gradient-to-b from-leaf to-forest shadow-clay" style={{ height: `${(d.value / max) * 85}%` }} />
        <span className="text-xs">{d.label}</span>
      </div>
    ))}</div>
  );
};
export const DonutChart = ({ data }: { data: { label: string; value: number }[] }) => {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const colors = ["var(--color-forest)", "var(--color-leaf)", "var(--color-lime)", "var(--color-warn)"];
  let at = 0;
  const stops = data.map((d, i) => `${colors[i % 4]} ${at}% ${(at += (d.value / total) * 100)}%`).join();
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="size-40 rounded-full [mask:radial-gradient(transparent_48px,black_49px)]" style={{ background: `conic-gradient(${stops})` }} />
      <ul className="w-full">{data.map((d, i) => <li key={d.label} className="flex items-center gap-2 py-1 font-semibold"><i className="size-3 rounded" style={{ background: colors[i % 4] }} />{d.label}: {d.value}</li>)}</ul>
    </div>
  );
};
export const ConfirmModal = ({ open, title, loading, onConfirm, onClose }: { open: boolean; title: string; loading?: boolean; onConfirm: () => void; onClose: () => void }) =>
  open ? (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-20 grid place-items-center bg-ink/50 p-4">
      <Card title={title} className="w-full max-w-md"><div className="flex gap-3">
        <Button variant="danger" loading={loading} onClick={onConfirm}>Confirm</Button><Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div></Card>
    </div>
  ) : null;
export const Loading = () => <Card className="animate-pulse text-center">Loading…</Card>;
export const Empty = ({ text, action }: { text: string; action?: ReactNode }) => <Card className="text-center"><p className="mb-3 text-muted">{text}</p>{action}</Card>;
export const ErrorState = ({ message, onRetry }: { message: string; onRetry?: () => void }) => <Card className="text-center"><p className="mb-3 text-danger">{message}</p>{onRetry && <Button onClick={onRetry}>Try again</Button>}</Card>;

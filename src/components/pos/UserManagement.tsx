"use client";

import { useCallback, useEffect, useState } from "react";
import { KeyRound, Trash2, UserPlus } from "lucide-react";
import { api, type Role } from "@/lib/client";

type U = { id: number; email: string; name: string | null; role: Role; createdAt: string };
const ROLES: Role[] = ["ADMIN", "MANAGER", "CASHIER"];

export default function UserManagement() {
  const [users, setUsers] = useState<U[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [f, setF] = useState({ name: "", email: "", password: "", role: "CASHIER" as Role });
  const [resetId, setResetId] = useState<number | null>(null);
  const [pw, setPw] = useState("");

  const load = useCallback(async () => {
    try { setUsers(await api<U[]>("/api/users")); } catch (e) { setMsg({ ok: false, text: (e as Error).message }); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function run(fn: () => Promise<unknown>, ok: string) {
    setMsg(null);
    try { await fn(); setMsg({ ok: true, text: ok }); await load(); return true; } catch (e) { setMsg({ ok: false, text: (e as Error).message }); return false; }
  }

  return (
    <div className="lf-fade mt-8 grid gap-6 xl:grid-cols-3">
      <form className="pos-panel space-y-4 p-5" onSubmit={async (e) => { e.preventDefault(); if (await run(() => api("/api/users", { method: "POST", json: f }), "User added.")) setF({ name: "", email: "", password: "", role: "CASHIER" }); }}>
        <h2 className="f-display flex items-center gap-2 text-3xl font-light"><UserPlus size={18} className="text-[#c9a66b]" aria-hidden /> Add a user</h2>
        <div><label htmlFor="un" className="pos-label">Name</label><input id="un" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="pos-input mt-1" /></div>
        <div><label htmlFor="ue" className="pos-label">Email</label><input id="ue" type="email" required autoComplete="off" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className="pos-input mt-1" /></div>
        <div><label htmlFor="up" className="pos-label">Password (8+ characters)</label><input id="up" type="password" required minLength={8} autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} className="pos-input mt-1" /></div>
        <div><label htmlFor="ur" className="pos-label">Role</label><select id="ur" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })} className="pos-input mt-1">{ROLES.map((r) => <option key={r}>{r}</option>)}</select></div>
        <button className="pos-btn pos-btn-gold w-full">Add user</button>
        <p className="text-xs font-light leading-5 text-[#f6efe3]/45">Admin: everything. Manager: stock, warehouse and reports. Cashier: selling only, up to 10% discount.</p>
      </form>

      <section className="xl:col-span-2" aria-label="Users">
        <p role="status" className={`mb-3 min-h-[1.25rem] text-sm ${msg?.ok ? "text-[#ecd9a8]" : "text-[#e7b4a6]"}`}>{msg?.text}</p>
        {loading ? <p className="py-10 text-center font-light text-[#f6efe3]/50">Loading…</p> : (
          <ul className="space-y-3">
            {users.map((u) => (
              <li key={u.id} className="pos-panel p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0"><p className="truncate font-light">{u.name || "—"}</p><p className="truncate text-xs text-[#f6efe3]/50">{u.email}</p></div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select aria-label={`Role for ${u.email}`} value={u.role} onChange={(e) => run(() => api(`/api/users/${u.id}`, { method: "PATCH", json: { role: e.target.value } }), "Role updated.")} className="pos-input !w-auto">{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
                    <button onClick={() => { setResetId(resetId === u.id ? null : u.id); setPw(""); }} className="pos-btn !px-3"><KeyRound size={14} /> Reset password</button>
                    <button aria-label={`Delete ${u.email}`} onClick={() => { if (window.confirm(`Delete ${u.email}? This cannot be undone.`)) run(() => api(`/api/users/${u.id}`, { method: "DELETE" }), "User deleted."); }} className="pos-btn pos-btn-danger !px-3"><Trash2 size={14} /></button>
                  </div>
                </div>
                {resetId === u.id && (
                  <form className="mt-4 flex gap-2" onSubmit={async (e) => { e.preventDefault(); if (await run(() => api(`/api/users/${u.id}`, { method: "PATCH", json: { password: pw } }), "Password reset.")) setResetId(null); }}>
                    <input aria-label="New password" type="password" required minLength={8} autoComplete="new-password" placeholder="New password (8+ characters)" value={pw} onChange={(e) => setPw(e.target.value)} className="pos-input" />
                    <button className="pos-btn pos-btn-gold shrink-0">Save</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

"use client";
import AdminGuard from "@/features/admin/components/AdminGuard";
import { useEffect, useState } from "react";
import { AdminService } from "@/infra/services/admin.service";
import Button from "@/shared/components/ui/Button";
import TextField from "@/shared/components/forms/TextField";
import { useAuthStore } from "@/store/auth.store";

export default function AdminDashboardPage() {
    const svc = new AdminService();
    const user = useAuthStore(s => s.user);
    const [users, setUsers] = useState<any[]>([]);
    const [audits, setAudits] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [showCreate, setShowCreate] = useState(false);
    const [newUser, setNewUser] = useState({ username: "", email: "", password: "", fullName: "", phoneNumber: "" });
    const [msg, setMsg] = useState("");

    useEffect(() => { fetchData(); }, []);

    async function fetchData() {
        setLoading(true);
        try {
            const u = await svc.listUsers();
            setUsers(u.content ?? u);
            const a = await svc.listAudits();
            setAudits(a.content ?? a);
        } catch (e) {}
        finally { setLoading(false); }
    }

    async function handleCreate(e:any) {
        e.preventDefault();
        try {
            await svc.createUser(newUser);
            setMsg("User created");
            setShowCreate(false);
            setNewUser({ username: "", email: "", password: "", fullName: "", phoneNumber: "" });
            fetchData();
        } catch (err:any) {
            setMsg(err?.response?.data?.message ?? "Create failed");
        }
    }

    return (
        <AdminGuard>
            <div className="p-8 max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <div className="text-sm text-zinc-400">Signed in as {user?.email ?? user?.fullName}</div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold">Users</h2>
                            <div className="flex gap-2">
                                <Button onClick={() => setShowCreate(true)}>Create user</Button>
                                <Button onClick={fetchData}>Refresh</Button>
                            </div>
                        </div>

                        {loading ? <div>Loading…</div> : (
                            <div className="space-y-3">
                                {users.map(u => (
                                    <div key={u.id} className="p-3 rounded bg-black/50 border border-white/6 flex justify-between items-center">
                                        <div>
                                            <div className="font-medium">{u.email ?? u.username}</div>
                                            <div className="text-xs text-zinc-400">{u.fullName} • {u.phoneNumber}</div>
                                        </div>
                                        <div className="text-sm text-zinc-300">{u.role}</div>
                                    </div>
                                ))}
                                {!users.length && <div className="text-zinc-400">No users</div>}
                            </div>
                        )}
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold">Audit (recent)</h2>
                            <Button onClick={fetchData}>Refresh</Button>
                        </div>

                        <div className="space-y-2 max-h-[420px] overflow-auto">
                            {audits.map((a, idx) => (
                                <div key={idx} className="text-sm p-2 bg-black/40 rounded">{a.message ?? JSON.stringify(a)}</div>
                            ))}
                            {!audits.length && <div className="text-zinc-400">No audit entries</div>}
                        </div>
                    </div>
                </div>

                {showCreate && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
                        <div className="bg-black/70 p-6 rounded-2xl border border-white/10 w-[520px]">
                            <h3 className="text-lg font-semibold mb-4">Create User</h3>
                            <form onSubmit={handleCreate} className="space-y-3">
                                <TextField label="Username" value={newUser.username} onChange={v => setNewUser(p => ({...p, username: v}))} />
                                <TextField label="Email" value={newUser.email} onChange={v => setNewUser(p => ({...p, email: v}))} type="email" />
                                <TextField label="Full Name" value={newUser.fullName} onChange={v => setNewUser(p => ({...p, fullName: v}))} />
                                <TextField label="Phone" value={newUser.phoneNumber} onChange={v => setNewUser(p => ({...p, phoneNumber: v}))} placeholder="+94771234567" />
                                <TextField label="Password" value={newUser.password} onChange={v => setNewUser(p => ({...p, password: v}))} type="password" />
                                <div className="flex gap-2 mt-3">
                                    <Button type="submit">Create</Button>
                                    <Button type="button" onClick={() => setShowCreate(false)}>Cancel</Button>
                                </div>
                            </form>
                            {msg && <div className="text-sm mt-3 text-zinc-300">{msg}</div>}
                        </div>
                    </div>
                )}
            </div>
        </AdminGuard>
    );
}

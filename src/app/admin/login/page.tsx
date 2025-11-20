"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import TextField from "@/shared/components/forms/TextField";
import Button from "@/shared/components/ui/Button";
import { useAdminConsoleLogin } from "@/features/admin/hooks/useAdminConsoleLogin";

export default function AdminConsoleLoginPage() {
    const router = useRouter();
    const [usernameOrEmail, setUsernameOrEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const { start, verify, loading, pending, error, message } = useAdminConsoleLogin();

    async function onStart(e:any) {
        e.preventDefault();
        await start(usernameOrEmail, password);
    }

    async function onVerify(e:any) {
        e.preventDefault();
        const ok = await verify(code);
        if (ok) router.push("/admin/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-black/60 p-8 rounded-2xl border border-white/10">
                <h2 className="text-2xl font-bold mb-4">Admin Console Login</h2>

                {!pending ? (
                    <form onSubmit={onStart} className="flex flex-col gap-4">
                        <TextField label="Username or Email" value={usernameOrEmail} onChange={setUsernameOrEmail} />
                        <TextField label="Password" value={password} onChange={setPassword} type="password" />
                        {error && <div className="text-red-400 text-sm">{error}</div>}
                        {message && <div className="text-zinc-300 text-sm">{message}</div>}
                        <Button type="submit" disabled={loading}>{loading ? "Sending OTP..." : "Send OTP"}</Button>
                    </form>
                ) : (
                    <form onSubmit={onVerify} className="flex flex-col gap-4">
                        <div className="text-sm text-zinc-300">Enter the OTP sent to your admin email</div>
                        <TextField label="OTP Code" value={code} onChange={setCode} />
                        {error && <div className="text-red-400 text-sm">{error}</div>}
                        <div className="flex gap-3">
                            <Button type="button" onClick={() => start(usernameOrEmail, password)} disabled={loading}>Resend</Button>
                            <Button type="submit" disabled={loading}>{loading ? "Verifying..." : "Verify"}</Button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

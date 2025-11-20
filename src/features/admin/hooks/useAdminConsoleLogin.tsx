"use client";
import { useState } from "react";
import { AdminService } from "@/infra/services/admin.service";
import { useAuthStore } from "@/store/auth.store";

export function useAdminConsoleLogin() {
    const svc = new AdminService();
    const setConsoleLogged = useAuthStore(s => s.setConsoleLogged);
    const [loading, setLoading] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    async function start(emailOrUsername: string, password: string) {
        setLoading(true); setError(null); setMessage(null);
        try {
            await svc.consoleLogin(emailOrUsername, password);
            setPending(true);
            setMessage("OTP sent to admin email. Enter code below.");
        } catch (err: any) {
            setError(err?.response?.data?.message ?? err?.message ?? "Failed to start console login");
        } finally { setLoading(false); }
    }

    async function verify(code: string) {
        setLoading(true); setError(null); setMessage(null);
        try {
            await svc.verifyConsoleOtp(code);
            setConsoleLogged(true);
            setPending(false);
            return true;
        } catch (err:any) {
            setError(err?.response?.data?.message ?? err?.message ?? "OTP validation failed");
            return false;
        } finally { setLoading(false); }
    }

    function reset() { setPending(false); setError(null); setMessage(null); setLoading(false); }

    return { start, verify, reset, loading, pending, error, message };
}

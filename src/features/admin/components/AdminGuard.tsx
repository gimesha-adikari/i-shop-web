"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const isAdmin = useAuthStore((s) => s.isAdmin());
    const consoleLogged = useAuthStore((s) => s.consoleLogged);
    const initialized = useAuthStore((s) => s.initialized);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        if (!initialized) {
            // still waiting for AuthInitializer to run /auth/me
            return;
        }

        // Once initialized, decide where to go
        if (!user) {
            setChecking(false);
            router.push("/login");
            return;
        }

        if (!isAdmin) {
            setChecking(false);
            router.push("/");
            return;
        }

        if (!consoleLogged) {
            setChecking(false);
            router.push("/admin/login");
            return;
        }

        setChecking(false);
    }, [initialized, user, isAdmin, consoleLogged, router]);

    if (checking || !initialized) {
        return (
            <div className="min-h-screen flex items-center justify-center text-zinc-400">
                Checking admin access…
            </div>
        );
    }

    if (!user || !isAdmin || !consoleLogged) {
        return (
            <div className="min-h-screen flex items-center justify-center text-zinc-400">
                Checking admin access…
            </div>
        );
    }

    return <>{children}</>;
}

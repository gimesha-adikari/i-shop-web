"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const user = useAuthStore(s => s.user);
    const isAdmin = useAuthStore(s => s.isAdmin());
    const consoleLogged = useAuthStore(s => s.consoleLogged);

    useEffect(() => {
        if (!user) {
            router.push("/login");
            return;
        }
        if (!isAdmin) {
            router.push("/");
            return;
        }
        if (!consoleLogged) {
            router.push("/admin/login");
            return;
        }
    }, [user, isAdmin, consoleLogged, router]);

    if (!user || !isAdmin || !consoleLogged) {
        return <div className="min-h-screen flex items-center justify-center text-zinc-400">Checking admin access…</div>;
    }

    return <>{children}</>;
}

"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import { authService } from "@/infra/services/auth.service";

export default function AuthInitializer() {
    const initialized = useAuthStore((s) => s.initialized);
    const setInitialized = useAuthStore((s) => s.setInitialized);
    const setUser = useAuthStore((s) => s.setUser);
    const clearAuth = useAuthStore((s) => s.clearAuth);

    useEffect(() => {
        if (initialized) return;

        let mounted = true;

        async function init() {
            try {
                const user = await authService.me();  // <-- MUST CALL THIS
                if (!mounted) return;

                if (user) setUser(user);
                else clearAuth();
            } catch {
                if (!mounted) return;
                clearAuth();
            } finally {
                if (mounted) setInitialized(true);
            }
        }

        init();

        return () => {
            mounted = false;
        };
    }, [initialized, setInitialized, setUser, clearAuth]);

    return null;
}

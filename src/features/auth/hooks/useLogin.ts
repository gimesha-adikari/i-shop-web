import { useCallback, useState } from "react";
import { AuthService, LoginRequest } from "@/infra/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";

export function useLogin() {
    const auth = new AuthService();
    const setTokens = useAuthStore((s) => s.setTokens);
    const setUser = useAuthStore((s) => s.setUser);
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(async (payload: LoginRequest) => {
        setLoading(true);
        setError(null);
        try {
            const resp = await auth.login(payload);
            setTokens(resp.accessToken, resp.refreshToken ?? null);
            if (resp.user) setUser(resp.user);
            router.replace("/dashboard");
        } catch (err: any) {
            setError(err?.response?.data?.message ?? err?.message ?? "Login failed");
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { login, loading, error };
}

import { useCallback, useState } from "react";
import { AuthService, LoginRequest } from "@/infra/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";

export function useLogin() {
    const setUser = useAuthStore((s) => s.setUser);
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(
        async (payload: LoginRequest) => {
            setLoading(true);
            setError(null);

            try {
                const auth = new AuthService();
                const user = await auth.login(payload);
                if (user) {
                    setUser(user);
                }
                router.replace("/dashboard");
            } catch (err: any) {
                const msg =
                    err?.response?.data?.message ??
                    err?.message ??
                    "Login failed";
                setError(msg);
                throw err;
            } finally {
                setLoading(false);
            }
        },
        [router, setUser]
    );

    return { login, loading, error };
}

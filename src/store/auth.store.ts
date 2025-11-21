import { create } from "zustand";
import { AuthService } from "@/infra/services/auth.service";
import type { UserResponse } from "@/features/auth/interfaces/dto";

type MaybeUser = UserResponse | null;

type AuthState = {
    user: MaybeUser;
    accessToken: string | null;
    consoleLogged: boolean;
    initialized: boolean;

    setTokens: (access: string | null) => void;
    setUser: (u: MaybeUser) => void;
    setConsoleLogged: (v: boolean) => void;
    setInitialized: (v: boolean) => void;

    clearAuth: () => void;
    loadFromCookies: () => Promise<void>;
    isAdmin: () => boolean;
};


export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    accessToken: null,
    consoleLogged: false,
    initialized: false,

    // In Model A we do not actually use the access token, but
    // we keep this for backwards compatibility so existing calls won't break.
    setTokens: (access) => {
        set({ accessToken: access ?? null });
    },

    setUser: (u) => {
        set({ user: u });
    },

    setConsoleLogged: (v) => {
        set({ consoleLogged: v });
    },

    setInitialized: (v) => {
        set({ initialized: v });
    },

    clearAuth: () => {
        set({
            user: null,
            accessToken: null,
            consoleLogged: false,
            // we *have* checked auth, and know there is no logged-in user
            initialized: true,
        });
    },

    // Used by AdminGuard (and can be used anywhere else)
    // to bootstrap user from cookies via /auth/me.
    loadFromCookies: async () => {
        const svc = new AuthService();
        try {
            const resp = await svc.me();
            const user = (resp as any)?.userDto ?? resp;

            if (user) {
                get().setUser(user);
                set({ initialized: true });
                return;
            }
            get().clearAuth();
        } catch {
            get().clearAuth();
        }
    },

    isAdmin: () => {
        const u = get().user;
        if (!u) return false;
        return String(u.role ?? "").toUpperCase().includes("ADMIN");
    },
}));

export const getAuthStore = (useAuthStore as any).getState;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { storage } from "@/utils/storage";

type User = {
    id?: number;
    email?: string;
    fullName?: string;
    role?: string;
    [k: string]: any;
};

type AuthState = {
    accessToken: string | null;
    refreshToken: string | null;
    user: User | null;
    consoleLogged: boolean;
    setTokens: (access: string, refresh?: string | null) => void;
    setUser: (u: User | null) => void;
    setConsoleLogged: (v: boolean) => void;
    clearAuth: () => void;
    isAdmin: () => boolean;
};

const initialAccess = typeof window !== "undefined" ? storage.get("accessToken") : null;
const initialRefresh = typeof window !== "undefined" ? storage.get("refreshToken") : null;
const initialUser = typeof window !== "undefined" ? storage.get("user") : null;
const initialConsole = typeof window !== "undefined" ? storage.get("consoleLogged") === true : false;

export const useAuthStore = create<AuthState>((set, get) => ({
    accessToken: initialAccess,
    refreshToken: initialRefresh,
    user: initialUser,
    consoleLogged: initialConsole,

    setTokens: (access, refresh = null) => {
        set(() => ({ accessToken: access, refreshToken: refresh }));

        if (access) storage.set("accessToken", access);
        else storage.remove("accessToken");

        if (refresh) storage.set("refreshToken", refresh);
        else storage.remove("refreshToken");
    },

    setUser: (u) => {
        set(() => ({ user: u }));
        if (u) storage.set("user", u);
        else storage.remove("user");
    },

    setConsoleLogged: (v) => {
        set(() => ({ consoleLogged: v }));
        if (v) storage.set("consoleLogged", true);
        else storage.remove("consoleLogged");
    },

    clearAuth: () => {
        set(() => ({
            accessToken: null,
            refreshToken: null,
            user: null,
            consoleLogged: false,
        }));

        storage.remove("accessToken");
        storage.remove("refreshToken");
        storage.remove("user");
        storage.remove("consoleLogged");
    },

    isAdmin: () => {
        const u = get().user;
        if (!u) return false;
        const role = (u.role || "").toUpperCase();
        return role.includes("ADMIN") || role.includes("SUPERADMIN");
    },
}));

export const getAuthStore = (useAuthStore as any).getState;

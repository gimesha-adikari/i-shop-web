/* eslint-disable @typescript-eslint/no-explicit-any */
const PREFIX = "ishop.";

export const storage = {
    set(key: string, value: any) {
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(value));
        } catch {
            /* ignore */
        }
    },
    get<T = any>(key: string): T | null {
        try {
            const raw = localStorage.getItem(PREFIX + key);
            if (!raw) return null;
            return JSON.parse(raw) as T;
        } catch {
            return null;
        }
    },
    remove(key: string) {
        try {
            localStorage.removeItem(PREFIX + key);
        } catch {}
    },
};

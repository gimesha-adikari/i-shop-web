"use client";

import { useState, useEffect, FormEvent } from "react";
import { AuthService } from "@/infra/services/auth.service";
import Button from "@/shared/components/ui/Button";
import TextField from "@/shared/components/forms/TextField";
import PasswordField from "@/shared/components/forms/PasswordField";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function LoginForm() {
    const router = useRouter();
    const setUser = useAuthStore((s) => s.setUser);

    const [form, setForm] = useState({
        usernameOrEmail: "",
        password: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [backendError, setBackendError] = useState("");
    const [loading, setLoading] = useState(false);

    function setField(key: "usernameOrEmail" | "password", value: string) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    function validateUsernameOrEmail(v: string) {
        if (!v) return "Username or email is required.";
        const isEmail = v.includes("@");
        if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
            return "Invalid email.";
        if (!isEmail && !/^[a-zA-Z0-9._-]{3,}$/i.test(v))
            return "Invalid username.";
        return "";
    }

    function validatePassword(v: string) {
        if (!v) return "Password is required.";
        if (v.length < 4) return "Minimum 4 characters.";
        return "";
    }

    useEffect(() => {
        setErrors({
            usernameOrEmail: validateUsernameOrEmail(form.usernameOrEmail),
            password: validatePassword(form.password),
        });
    }, [form]);

    const isValid = Object.values(errors).every((e) => e === "");

    async function submit(e: FormEvent) {
        e.preventDefault();
        if (!isValid || loading) return;

        setBackendError("");
        setLoading(true);

        try {
            const service = new AuthService();
            const user = await service.login({
                usernameOrEmail: form.usernameOrEmail,
                password: form.password,
            });

            if (user) {
                setUser(user);
                router.push("/");
            } else {
                setBackendError("Login succeeded, but user data unavailable.");
            }
        } catch (err: any) {
            setBackendError(
                err?.response?.data?.message ?? "Login failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4">
            <TextField
                label="Username or Email"
                value={form.usernameOrEmail}
                onChange={(v) => setField("usernameOrEmail", v)}
                error={errors.usernameOrEmail}
            />

            <PasswordField
                label="Password"
                value={form.password}
                onChange={(v) => setField("password", v)}
                error={errors.password}
            />

            {backendError && (
                <p className="text-red-500 text-sm">{backendError}</p>
            )}

            <Button type="submit" disabled={!isValid || loading}>
                {loading ? "Logging in..." : "Login"}
            </Button>
        </form>
    );
}

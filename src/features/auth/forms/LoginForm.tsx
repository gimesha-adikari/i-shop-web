"use client";

import { useState, useEffect } from "react";
import { AuthService } from "@/infra/services/auth.service";
import Button from "@/shared/components/ui/Button";
import TextField from "@/shared/components/forms/TextField";
import PasswordField from "@/shared/components/forms/PasswordField";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function LoginForm() {
    const router = useRouter();
    const setTokens = useAuthStore((s) => s.setTokens);
    const setUser = useAuthStore((s) => s.setUser);

    const [form, setForm] = useState({
        usernameOrEmail: "",
        password: "",
    });

    const [errors, setErrors] = useState<any>({});
    const [backendError, setBackendError] = useState("");
    const [loading, setLoading] = useState(false);

    function setField(key: string, value: string) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    function validateUsernameOrEmail(v: string) {
        if (!v) return "Username or email is required.";

        const isEmail = v.includes("@");
        if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email.";

        if (!isEmail && !/^[a-zA-Z0-9._-]{3,}$/i.test(v)) return "Invalid username.";

        return "";
    }

    function validatePassword(v: string) {
        if (!v) return "Password is required.";
        if (v.length < 4) return "Minimum 4 characters required.";
        return "";
    }

    useEffect(() => {
        const e: any = {};
        e.usernameOrEmail = validateUsernameOrEmail(form.usernameOrEmail);
        e.password = validatePassword(form.password);
        setErrors(e);
    }, [form]);

    const isValid = Object.values(errors).every((e) => e === "");

    async function submit(e: any) {
        e.preventDefault();
        if (!isValid || loading) return;

        setBackendError("");
        setLoading(true);

        try {
            const service = new AuthService();
            const res = await service.login({
                usernameOrEmail: form.usernameOrEmail,
                password: form.password,
            });

            setTokens(res.accessToken, res.refreshToken);
            setUser(res.userDto);

            router.push("/");
        } catch (err: any) {
            setBackendError(err?.response?.data?.message ?? "Login failed");
        }

        setLoading(false);
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4">
            <TextField
                label="Username or Email"
                value={form.usernameOrEmail}
                onChange={(v) => setField("usernameOrEmail", v)}
                error={errors.usernameOrEmail}
                hint="You can use either your username or email address."
            />

            <PasswordField
                label="Password"
                value={form.password}
                onChange={(v) => setField("password", v)}
                error={errors.password}
            />

            {backendError && <p className="text-red-500 text-sm">{backendError}</p>}

            <Button type="submit" disabled={!isValid || loading}>
                {loading ? "Logging in..." : "Login"}
            </Button>
        </form>
    );
}

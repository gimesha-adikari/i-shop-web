"use client";

import { useState, useMemo, useEffect } from "react";
import { AuthService } from "@/infra/services/auth.service";
import Button from "@/shared/components/ui/Button";
import TextField from "@/shared/components/forms/TextField";
import PasswordField from "@/shared/components/forms/PasswordField";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
    const router = useRouter();
    const service = new AuthService();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        fullName: "",
        phoneNumber: "",
    });

    const [errors, setErrors] = useState<any>({});
    const [backendError, setBackendError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function setField(key: string, value: string) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    function validateUsername(v: string) {
        if (!v) return "Username is required.";
        if (!/^[a-z0-9._-]{3,32}$/.test(v))
            return "Use 3–32 characters: a-z, 0-9, dot, dash, underscore.";
        return "";
    }

    function validateEmail(v: string) {
        if (!v) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Invalid email.";
        return "";
    }

    function validatePassword(v: string) {
        if (!v) return "Password is required.";
        if (v.length < 8) return "Minimum 8 characters.";

        const issues = [];
        if (!/[A-Z]/.test(v)) issues.push("uppercase letter");
        if (!/[a-z]/.test(v)) issues.push("lowercase letter");
        if (!/[0-9]/.test(v)) issues.push("digit");
        if (!/[^A-Za-z0-9]/.test(v)) issues.push("symbol");

        if (issues.length) return "Missing: " + issues.join(", ");
        return "";
    }

    function validateFullName(v: string) {
        if (!v) return "Full name required.";
        if (!/^[A-Za-z]+\s+[A-Za-z]+(\s+[A-Za-z]+)?$/.test(v))
            return "Use: First Last or First Middle Last.";
        return "";
    }

    function validatePhone(v: string) {
        if (!v) return "Phone number required.";
        // normalize for validation: remove non-digits and leading +94
        const digits = v.replace(/\D/g, "").replace(/^94/, "");
        if (digits.length < 9) return "Enter a 9-digit phone number after country code.";
        return "";
    }

    const passwordStrength = useMemo(() => {
        const pw = form.password;
        let score = 0;
        if (pw.length >= 8) score++;
        if (/[A-Z]/.test(pw)) score++;
        if (/[0-9]/.test(pw)) score++;
        if (/[^A-Za-z0-9]/.test(pw)) score++;
        return score;
    }, [form.password]);

    useEffect(() => {
        const e: any = {};
        e.username = validateUsername(form.username);
        e.email = validateEmail(form.email);
        e.password = validatePassword(form.password);
        e.fullName = validateFullName(form.fullName);

        // auto-normalize phone: if starts with 0 -> convert to +94...
        let phone = form.phoneNumber || "";
        if (phone.startsWith("0") && phone.length >= 9) {
            phone = "+94" + phone.slice(1);
            setForm((prev) => ({ ...prev, phoneNumber: phone }));
        }
        e.phoneNumber = validatePhone(phone);

        setErrors(e);
    }, [form]);

    const isValid = Object.values(errors).every((e) => e === "");

    async function submit(e: any) {
        e.preventDefault();
        if (!isValid) return;

        setBackendError("");
        setSuccessMessage("");
        setLoading(true);

        try {
            await service.register({
                username: form.username,
                email: form.email.toLowerCase(),
                password: form.password,
                fullName: form.fullName,
                phoneNumber: form.phoneNumber,
            });

            setSuccessMessage("Account created! Check your email to verify.");
            setTimeout(() => router.push("/login"), 1500);
        } catch (err: any) {
            setBackendError(err?.response?.data?.message ?? "Registration failed");
        }

        setLoading(false);
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4">
            <TextField
                label="Username"
                value={form.username}
                onChange={(v) => setField("username", v)}
                error={errors.username}
                hint="Lowercase letters, numbers, dot, dash, underscore."
            />

            <TextField
                label="Email"
                value={form.email}
                onChange={(v) => setField("email", v.toLowerCase())}
                error={errors.email}
                type="email"
                hint="We will send a verification email."
            />

            <div className="flex flex-col w-full gap-1">
                <PasswordField
                    label="Password"
                    value={form.password}
                    onChange={(v) => setField("password", v)}
                    error={errors.password}
                    showRequirements
                />
            </div>

            <TextField
                label="Full Name"
                value={form.fullName}
                onChange={(v) => setField("fullName", v)}
                error={errors.fullName}
            />

            <TextField
                label="Phone Number"
                value={form.phoneNumber}
                onChange={(v) => setField("phoneNumber", v)}
                error={errors.phoneNumber}
                type="phone"
                placeholder="+94 77 123 4567"
                hint="Format: +94 XX XXX XXXX (we will auto-convert leading 0 → +94)"
            />

            {backendError && <p className="text-red-500 text-sm">{backendError}</p>}
            {successMessage && <p className="text-emerald-400 text-sm">{successMessage}</p>}

            <Button disabled={!isValid || loading} type="submit">
                {loading ? "Registering..." : "Register"}
            </Button>
        </form>
    );
}

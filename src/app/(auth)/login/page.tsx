"use client";

import dynamic from "next/dynamic";
import AuthWrapper from "@/shared/components/layout/AuthWrapper";

const LoginForm = dynamic(() => import("@/features/auth/forms/LoginForm"), { ssr: false });

export default function Page() {
    return (
        <AuthWrapper title="Welcome Back" subtitle="Log in to your i-Shop account">
            <LoginForm />
        </AuthWrapper>
    );
}

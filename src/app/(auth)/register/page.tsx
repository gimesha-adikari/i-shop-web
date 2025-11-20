"use client";

import dynamic from "next/dynamic";
import AuthWrapper from "@/shared/components/layout/AuthWrapper";

const RegisterForm = dynamic(() => import("@/features/auth/forms/RegisterForm"), { ssr: false });

export default function Page() {
    return (
        <AuthWrapper title="Create Account" subtitle="Join i-Shop today">
            <RegisterForm />
        </AuthWrapper>
    );
}

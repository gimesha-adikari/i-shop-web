import "./globals.css";
import React from "react";
import AuthInitializer from "@/features/auth/components/AuthInitializer";

export const metadata = {
    title: "I-Shop",
    description: "Admin / Inventory UI for I-Shop",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body>
        <AuthInitializer />
        {children}
        </body>
        </html>
    );
}

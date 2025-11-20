"use client";

import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export default function Input({ label, ...props }: Props) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm text-zinc-300">{label}</label>
            <input
                {...props}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white
                           focus:outline-none focus:ring-2 focus:ring-indigo-500
                           placeholder:text-zinc-500 transition"
            />
        </div>
    );
}

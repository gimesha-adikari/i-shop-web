"use client";
import { useState, useId } from "react";
import { Lock, Eye, EyeOff, Info, CheckCircle, AlertCircle } from "lucide-react";

type Props = {
    label: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
    placeholder?: string;
    showRequirements?: boolean;
};

function calculateStrength(pw: string) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
}

export default function PasswordField({
                                          label,
                                          value,
                                          onChange,
                                          error,
                                          placeholder = "",
                                          showRequirements = true,
                                      }: Props) {
    const [show, setShow] = useState(false);
    const [focused, setFocused] = useState(false);
    const id = useId();
    const strength = calculateStrength(value);
    const hasValue = value.length > 0;
    const showSuccess = !error && hasValue;

    return (
        <div className="w-full">
            <div
                className={`relative rounded-lg p-0 bg-white/6 backdrop-blur-sm border transition-all duration-200
                ${error ? "border-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.06)]" : ""}
                ${showSuccess ? "border-emerald-400 shadow-[0_0_0_4px_rgba(34,197,94,0.06)]" : "border-white/10"}
            `}
            >
                <div className="flex items-center gap-3 px-3 py-[6px]">
                    <div className="text-zinc-300"><Lock size={16} /></div>

                    <div className="relative flex-1">
                        <input
                            id={id}
                            type={show ? "text" : "password"}
                            value={value}
                            placeholder={focused || hasValue ? placeholder : ""}
                            onChange={(e) => onChange(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            className="w-full bg-transparent outline-none text-white text-sm px-0 py-2"
                        />

                        {/* UPDATED LABEL */}
                        <label
                            htmlFor={id}
                            className={`absolute left-0 -top-2 text-xs px-1 rounded transition-all duration-200
                                ${focused || hasValue ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-80"}
                                ${error ? "text-red-400" : showSuccess ? "text-emerald-300" : "text-zinc-400"}
                                bg-black/40`}
                        >
                            {label}
                        </label>
                    </div>

                    {/* tooltip + eye + state */}
                    <div className="flex items-center gap-3">
                        {showRequirements && (
                            <div className="relative group">
                                <button type="button" className="text-zinc-400">
                                    <Info size={16} />
                                </button>
                                <div className="pointer-events-none absolute right-0 top-8 w-56 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/75 text-xs text-zinc-200 p-2 rounded shadow-lg">
                                    <div className="text-sm font-medium">Password requirements</div>
                                    <ul className="mt-1 text-xs space-y-1">
                                        <li>Minimum 8 characters</li>
                                        <li>Uppercase letter</li>
                                        <li>Lowercase letter</li>
                                        <li>Number</li>
                                        <li>Symbol</li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => setShow(!show)}
                            className="text-zinc-300 hover:text-white"
                        >
                            {show ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>

                        <div>
                            {error ? (
                                <AlertCircle size={16} className="text-red-400" />
                            ) : (
                                showSuccess && <CheckCircle size={16} className="text-emerald-400" />
                            )}
                        </div>
                    </div>
                </div>

                {/* strength bar */}
                <div className="px-3 pb-3 pt-0">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                            style={{ width: `${(strength / 4) * 100}%` }}
                            className={`h-full transition-all ${
                                strength < 2 ? "bg-rose-500" : strength === 2 ? "bg-amber-400" : "bg-emerald-400"
                            }`}
                        />
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">
                        {strength < 2 ? "Weak" : strength === 2 ? "Okay" : "Strong"}
                    </div>
                </div>
            </div>

            {/* animated validation */}
            <div className="h-6 mt-1">
                <div
                    className={`transform transition-all duration-300 ${
                        error ? "translate-y-0 opacity-100" : "translate-y-[-6px] opacity-0"
                    }`}
                >
                    {error && (
                        <p className="text-red-500 text-xs flex items-center gap-2">
                            <AlertCircle size={14} />
                            {error}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

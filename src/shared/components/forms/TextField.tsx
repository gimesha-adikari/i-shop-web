"use client";
import { useState, useEffect, useId } from "react";
import { User, Mail, Phone, CheckCircle, AlertCircle, Info } from "lucide-react";

type Props = {
    label: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
    type?: string;
    placeholder?: string;
    name?: string;
    hint?: string; // tooltip hint text
};

const iconByType = (type?: string) => {
    if (!type) return <User size={16} />;
    const t = type.toLowerCase();
    if (t === "email") return <Mail size={16} />;
    if (t === "tel" || t === "phone") return <Phone size={16} />;
    return <User size={16} />;
};

export default function TextField({
                                      label,
                                      value,
                                      onChange,
                                      error,
                                      type = "text",
                                      placeholder = "",
                                      name,
                                      hint,
                                  }: Props) {
    const id = useId();
    const [focused, setFocused] = useState(false);
    const hasValue = value && value.length > 0;
    const showSuccess = !error && hasValue;

    // For strict phone mask we only transform the input, not enforce keystrokes
    useEffect(() => {
        if (type === "tel" || type === "phone") {
            // normalize: start with 0 -> +94..., allow +94 or 94 or digits
            let raw = value.replace(/[^\d+]/g, "");
            if (raw.startsWith("0")) raw = "+94" + raw.slice(1);
            else if (raw.startsWith("94") && !raw.startsWith("+94")) raw = "+" + raw;
            if (raw !== value) onChange(raw);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function formatPhoneStrict(v: string) {
        // strip non-digits
        let digits = v.replace(/\D/g, "");
        // drop leading 94 if user typed +94 already handled; normalize digits to after +94
        if (digits.startsWith("94")) digits = digits.slice(2);
        // if user typed leading 0 -> remove it (we expect caller normalized to +94)
        if (digits.startsWith("0")) digits = digits.slice(1);
        // groups: 2,3,4
        const a = digits.slice(0, 2);
        const b = digits.slice(2, 5);
        const c = digits.slice(5, 9);
        const parts = [];
        if (a) parts.push(a);
        if (b) parts.push(b);
        if (c) parts.push(c);
        return parts.length ? `+94 ${parts.join(" ")}` : "";
    }

    const leftIcon = iconByType(type);

    return (
        <div className="w-full">
            <div
                className={`relative rounded-lg p-0 bg-white/6 backdrop-blur-sm border transition-all duration-200
          ${error ? "border-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.06)]" : ""}
          ${showSuccess ? "border-emerald-400 shadow-[0_0_0_4px_rgba(34,197,94,0.06)]" : "border-white/10"}
          `}
            >
                <div className="flex items-center gap-3 px-3 py-[6px]">
                    <div className="flex items-center text-zinc-300">
                        {leftIcon}
                    </div>

                    <div className="relative flex-1">
                        <input
                            id={id}
                            name={name}
                            type={type === "phone" ? "tel" : type}
                            value={
                                type === "phone" || type === "tel"
                                    ? // display formatted +94 ... when user focus out
                                    (value.startsWith("+94") ? formatPhoneStrict(value) : value)
                                    : value
                            }
                            placeholder={focused || value ? placeholder : ""}
                            onChange={(e) => {
                                let v = e.target.value;
                                if (type === "phone" || type === "tel") {
                                    // remove letters and keep digits/+
                                    v = v.replace(/[^+\d]/g, "");
                                    // normalize initial 0 -> +94
                                    if (v.startsWith("0")) v = "+94" + v.slice(1);
                                    // force +94 prefix if user typed 94
                                    if (v.startsWith("94")) v = "+" + v;
                                }
                                onChange(v);
                            }}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            className={`w-full bg-transparent outline-none text-white text-sm px-0 py-2
                ${placeholder ? "" : ""}`}
                        />

                        {/* Floating label */}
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

                    {/* hint icon */}
                    {hint && (
                        <div className="ml-2 relative group">
                            <button type="button" className="text-zinc-400">
                                <Info size={16} />
                            </button>
                            <div
                                className="pointer-events-none absolute right-0 top-8 w-56 opacity-0 group-hover:opacity-100 transition-opacity duration-200
                  bg-black/75 text-xs text-zinc-200 p-2 rounded shadow-lg"
                            >
                                {hint}
                            </div>
                        </div>
                    )}

                    {/* success / error icon */}
                    <div className="ml-2">
                        {error ? <AlertCircle size={16} className="text-red-400" /> : (showSuccess && <CheckCircle size={16} className="text-emerald-400" />)}
                    </div>
                </div>
            </div>

            {/* animated validation message */}
            <div className="h-6 mt-1">
                <div
                    className={`transform transition-all duration-300 ${
                        error ? "translate-y-0 opacity-100" : "translate-y-[-6px] opacity-0"
                    }`}
                >
                    {error && <p className="text-red-500 text-xs flex items-center gap-2"><AlertCircle size={14} />{error}</p>}
                </div>
            </div>
        </div>
    );
}

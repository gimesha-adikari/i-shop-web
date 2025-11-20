"use client";
import dynamic from "next/dynamic";
import { ReactNode, useCallback, useState } from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
const LoginForm = dynamic(() => import("@/features/auth/forms/LoginForm"), { ssr: false });
const RegisterForm = dynamic(() => import("@/features/auth/forms/RegisterForm"), { ssr: false });

interface Props {
    title?: string;
    subtitle?: string;
    children?: ReactNode;
}

export default function AuthWrapper({ title = "Welcome", subtitle }: Props) {
    const [mode, setMode] = useState<"login" | "register">("login");
    const particlesInit = useCallback(async (engine: any) => {
        await loadSlim(engine);
    }, []);

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hiddentext-white">
            <Particles
                id="auth_particles"
                init={particlesInit}
                className="absolute inset-0 -z-10"
                options={{
                    fullScreen: { enable: false },
                    background: { color: "transparent" },
                    particles: {
                        number: { value: 70 },
                        size: { value: 2 },
                        move: { enable: true, speed: 0.7 },
                        color: { value: "#8b5cf6" },
                        opacity: { value: 0.3 },
                        links: { enable: true, color: "#6d28d9", opacity: 0.2 }
                    }
                }}
            />
            <div className="absolute inset-0 -z-20 pointer-events-none">
                <div className="absolute top-[-8%] left-[2%] w-[900px] h-[900px] bg-indigo-600/28 blur-[140px] opacity-55 animate-auth-aurora" />
                <div className="absolute bottom-[-8%] right-[2%] w-[1000px] h-[1000px] bg-purple-600/26 blur-[160px] opacity-48 animate-auth-aurora-delay" />
            </div>

            <div className="relative max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="hidden md:flex flex-col justify-center gap-6 pl-8"
                >
                    <div className="relative">
                        <h2 className="text-4xl font-bold mb-3">Discover Devices</h2>
                        <p className="text-zinc-400 max-w-lg">Explore featured phones, laptops, headphones and smart home gadgets — all curated for you.</p>
                    </div>

                    <div className="relative w-full h-[420px] flex items-center justify-center">
                        <div className="relative w-[380px] h-[300px]">
                            <svg viewBox="0 0 200 120" className="absolute left-6 top-0 w-44 h-28 opacity-90 transform-gpu animate-float-1" >
                                <rect x="0" y="0" rx="8" ry="8" width="200" height="120" fill="url(#g1)" />
                                <defs>
                                    <linearGradient id="g1" x1="0" x2="1">
                                        <stop offset="0" stopColor="#6d28d9" stopOpacity="0.8" />
                                        <stop offset="1" stopColor="#c084fc" stopOpacity="0.6" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            <svg viewBox="0 0 220 140" className="absolute right-0 bottom-0 w-48 h-32 opacity-85 transform-gpu animate-float-2">
                                <rect x="0" y="0" rx="12" ry="12" width="220" height="140" fill="url(#g2)" />
                                <defs>
                                    <linearGradient id="g2" x1="0" x2="1">
                                        <stop offset="0" stopColor="#7c3aed" stopOpacity="0.85" />
                                        <stop offset="1" stopColor="#fb7185" stopOpacity="0.45" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-56 h-36 rounded-2xl bg-gradient-to-br from-indigo-700/60 to-purple-600/45 border border-white/10 shadow-[0_10px_40px_rgba(99,102,241,0.18)]" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white/3 border border-white/6">
                            <h4 className="font-semibold">Free delivery</h4>
                            <p className="text-sm text-zinc-400">Fast shipping on all orders</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/3 border border-white/6">
                            <h4 className="font-semibold">Secure payment</h4>
                            <p className="text-sm text-zinc-400">Encrypted checkout</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center justify-center"
                >
                    <AuthCard mode={mode} setMode={setMode} title={title} subtitle={subtitle} />
                </motion.div>
            </div>

            <style jsx global>{`
        @keyframes auth-aurora {
          0% { transform: translateX(0) }
          50% { transform: translateX(40px) }
          100% { transform: translateX(0) }
        }
        @keyframes auth-aurora-delay {
          0% { transform: translateX(0) }
          50% { transform: translateX(-40px) }
          100% { transform: translateX(0) }
        }
        @keyframes float1 { 0%{ transform: translateY(0)} 50%{ transform: translateY(-10px)} 100%{ transform: translateY(0)} }
        @keyframes float2 { 0%{ transform: translateY(0)} 50%{ transform: translateY(10px)} 100%{ transform: translateY(0)} }
        .animate-auth-aurora { animation: auth-aurora 14s ease-in-out infinite; }
        .animate-auth-aurora-delay { animation: auth-aurora-delay 18s ease-in-out infinite; }
        .animate-float-1 { animation: float1 6s ease-in-out infinite; }
        .animate-float-2 { animation: float2 7s ease-in-out infinite; }
      `}</style>
        </div>
    );
}

function AuthCard({ mode, setMode, title, subtitle }: { mode: "login" | "register"; setMode: (m: "login" | "register") => void; title?: string; subtitle?: string; }) {
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
    const ref = (e: HTMLElement | null) => {
        if (!e) return;
        e.onpointermove = (ev: PointerEvent) => {
            const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width;
            const py = (ev.clientY - rect.top) / rect.height;
            const ry = (px - 0.5) * 20;
            const rx = (py - 0.5) * -12;
            setTilt({ rx, ry });
        };
        e.onpointerleave = () => setTilt({ rx: 0, ry: 0 });
    };

    return (
        <div ref={ref as any} style={{ perspective: 1200 }} className="w-full max-w-md">
            <motion.div
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative rounded-3xl p-[2px] bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-pink-500/18 shadow-[0_0_60px_-20px_rgba(120,60,240,0.28)]"
            >
                <div className="relative rounded-3xl p-8 bg-black/70 backdrop-blur-xl border border-white/10">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold">{mode === "login" ? "Welcome Back" : "Create Account"}</h1>
                            <p className="text-zinc-400 text-sm">{mode === "login" ? "Log in to your i-Shop account" : "Join i-Shop today"}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setMode("login")} className={`px-3 py-1 rounded-md ${mode === "login" ? "bg-white/8" : "bg-transparent"} text-sm`}>Login</button>
                            <button onClick={() => setMode("register")} className={`px-3 py-1 rounded-md ${mode === "register" ? "bg-white/8" : "bg-transparent"} text-sm`}>Register</button>
                        </div>
                    </div>

                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45 }}
                    >
                        {mode === "login" ? <LoginForm /> : <RegisterForm />}
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}

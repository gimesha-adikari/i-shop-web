"use client";
export const dynamic = "force-dynamic";

import { motion } from "framer-motion";
import Link from "next/link";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function LandingPage() {
    const particlesInit = useCallback(async (engine: any) => {
        await loadSlim(engine);
    }, []);

    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const isAdmin = useAuthStore((s) => s.isAdmin());
    const consoleLogged = useAuthStore((s) => s.consoleLogged);
    const clearAuth = useAuthStore((s) => s.clearAuth);
    const setConsoleLogged = useAuthStore((s) => s.setConsoleLogged);

    function handleLogout() {
        clearAuth();
        router.push("/");
    }

    function handleAdminConsoleLogout() {
        setConsoleLogged(false); // backend also invalidates session once you call POST /logout-console
        router.push("/");
    }

    return (
        <div className="relative min-h-screen text-white overflow-hidden">
            <Particles
                id="tsparticles"
                init={particlesInit}
                className="absolute inset-0 -z-10"
                options={{
                    fullScreen: { enable: false },
                    background: { color: "transparent" },
                    particles: {
                        number: { value: 60 },
                        size: { value: 2 },
                        color: { value: "#8b5cf6" },
                        move: { enable: true, speed: 1.2 },
                        opacity: { value: 0.4 },
                        links: { enable: true, color: "#6366f1", opacity: 0.3 },
                    },
                }}
            />

            {/* Gradient background */}
            <div className="absolute inset-0 -z-20 pointer-events-none">
                <div className="absolute -top-20 left-0 w-full h-[600px] bg-gradient-to-br from-indigo-600/30 via-purple-500/20 to-pink-500/20 blur-[120px] opacity-70 animate-aurora" />
                <div className="absolute bottom-0 right-0 w-full h-[600px] bg-gradient-to-br from-fuchsia-500/30 to-indigo-500/30 blur-[120px] opacity-60 animate-aurora-delay" />
            </div>

            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-white/5 border-b border-white/10"
            >
                <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
                    <motion.h1
                        whileHover={{ scale: 1.05 }}
                        className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent cursor-pointer"
                        onClick={() => router.push("/")}
                    >
                        i-Shop
                    </motion.h1>

                    <nav className="hidden md:flex items-center gap-6 text-sm">
                        <Link href="#categories" className="hover:text-indigo-400 transition">Categories</Link>
                        <Link href="#features" className="hover:text-indigo-400 transition">Features</Link>
                        <Link href="#stack" className="hover:text-indigo-400 transition">Tech</Link>

                        {/* Logged in */}
                        {user ? (
                            <>
                                {/* If admin */}
                                {isAdmin && (
                                    <>
                                        {!consoleLogged ? (
                                            <Link
                                                href="/admin/login"
                                                className="px-4 py-2 rounded-full bg-yellow-600 hover:bg-yellow-500 shadow-xl shadow-yellow-600/40"
                                            >
                                                Admin Console Login
                                            </Link>
                                        ) : (
                                            <Link
                                                href="/admin/dashboard"
                                                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-600/40"
                                            >
                                                Admin Dashboard
                                            </Link>
                                        )}
                                    </>
                                )}

                                {/* Normal user dashboard */}
                                {!isAdmin && (
                                    <Link
                                        href="/dashboard"
                                        className="px-4 py-2 rounded-full bg-white/6 hover:bg-white/8 transition text-sm"
                                    >
                                        Dashboard
                                    </Link>
                                )}

                                <button
                                    onClick={() => {
                                        isAdmin && consoleLogged
                                            ? handleAdminConsoleLogout()
                                            : handleLogout();
                                    }}
                                    className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-500 shadow-xl shadow-red-600/30 text-sm"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            // Not logged in
                            <>
                                <Link
                                    href="/login"
                                    className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/40 text-sm"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition text-sm"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </motion.header>

            {/* HERO */}
            <section className="pt-40 pb-32 text-center px-6 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 0.4, scale: 1 }}
                    transition={{ duration: 2 }}
                    className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-indigo-500/20 blur-2xl animate-spin-slow"
                />

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-5xl sm:text-7xl font-extrabold leading-tight tracking-tight mb-8"
                >
                    Your Premium Electronics Store
                    <span className="block mt-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(139,92,246,0.8)]">
                        Cutting-Edge Tech Awaits
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    className="max-w-2xl mx-auto text-lg text-zinc-300 mb-12"
                >
                    Shop the latest electronics at the best prices: smartphones, laptops,
                    gaming gear, headsets, smart home devices, and more.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="flex justify-center gap-6 relative z-10"
                >
                    {user ? (
                        <>
                            {isAdmin && consoleLogged && (
                                <motion.a
                                    href="/admin/dashboard"
                                    whileHover={{ scale: 1.08 }}
                                    className="px-10 py-3 rounded-full text-lg bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-600/40 transition"
                                >
                                    Admin Dashboard
                                </motion.a>
                            )}

                            {!isAdmin && (
                                <motion.a
                                    href="/dashboard"
                                    whileHover={{ scale: 1.08 }}
                                    className="px-10 py-3 rounded-full text-lg bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-600/40 transition"
                                >
                                    Go to Dashboard
                                </motion.a>
                            )}

                            <button
                                onClick={handleLogout}
                                className="px-10 py-3 rounded-full text-lg border border-white/20 bg-white/5 hover:bg-white/10 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <motion.a
                                href="/products"
                                whileHover={{ scale: 1.08 }}
                                className="px-10 py-3 rounded-full text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-2xl shadow-purple-800/40 transition"
                            >
                                Shop Now
                            </motion.a>
                            <motion.a
                                href="#categories"
                                whileHover={{ scale: 1.04 }}
                                className="px-10 py-3 rounded-full text-lg border border-white/20 bg-white/5 hover:bg-white/10 transition"
                            >
                                Browse Categories
                            </motion.a>
                        </>
                    )}
                </motion.div>
            </section>

            <section id="categories" className="py-32 px-6 relative">
                <h2 className="text-4xl font-bold text-center mb-20">Trending Categories</h2>

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {[
                        ["Smartphones", "Latest flagship and budget phones"],
                        ["Laptops", "High-performance and gaming laptops"],
                        ["Headphones", "Wireless · Noise-cancelling · Studio"],
                        ["Gaming Gear", "Consoles · Controllers · RGB Accessories"],
                        ["Smart Home", "Speakers · Lighting · Sensors"],
                        ["Accessories", "Cables · Chargers · Cases · Adapters"],
                    ].map(([title, desc]) => (
                        <motion.div
                            key={title}
                            whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="p-[2px] rounded-2xl bg-gradient-to-br from-purple-500/30 via-indigo-500/20 to-pink-500/30 shadow-xl shadow-purple-900/30"
                        >
                            <div className="rounded-2xl p-8 bg-black/70 backdrop-blur-xl border border-white/10 min-h-[220px]">
                                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                                <p className="text-zinc-400">{desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section id="features" className="py-28 bg-black/40 backdrop-blur-xl border-y border-white/10">
                <h2 className="text-4xl font-bold text-center mb-16">Why Shop With i-Shop?</h2>

                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-lg px-6">
                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">🚚 Fast Delivery</h3>
                        <p className="text-zinc-400">Quick nationwide shipping.</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">🛡 1-Year Warranty</h3>
                        <p className="text-zinc-400">Official product warranty.</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">🔒 Secure Payments</h3>
                        <p className="text-zinc-400">SSL encrypted checkout.</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">⭐ Top-Rated Products</h3>
                        <p className="text-zinc-400">Trusted and reviewed devices.</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">💬 24/7 Support</h3>
                        <p className="text-zinc-400">Fast customer service.</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-semibold mb-2">💰 Best Prices</h3>
                        <p className="text-zinc-400">Affordable electronics daily.</p>
                    </div>
                </div>
            </section>

            <section id="stack" className="py-32 px-6">
                <h2 className="text-4xl font-bold text-center mb-14">Tech Stack</h2>

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
                    >
                        <h3 className="text-2xl font-bold mb-4">Backend</h3>
                        <p className="text-zinc-400">
                            Java 21 · Spring Boot 3.5 · Spring Security · JWT · OTP
                            Thymeleaf Email · JPA · MySQL · OpenAPI 3
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
                    >
                        <h3 className="text-2xl font-bold mb-4">Frontend</h3>
                        <p className="text-zinc-400">
                            Next.js 16 · React 19 · TailwindCSS 4
                            Zustand · Axios · App Router Architecture
                        </p>
                    </motion.div>
                </div>
            </section>

            <footer className="py-10 text-center text-zinc-500">© {new Date().getFullYear()} i-Shop</footer>

            <style jsx global>{`
                @keyframes aurora {
                    0% { transform: translateX(0px); }
                    50% { transform: translateX(40px); }
                    100% { transform: translateX(0px); }
                }
                .animate-aurora { animation: aurora 8s ease-in-out infinite; }
                .animate-aurora-delay { animation: aurora 10s ease-in-out infinite; }
                @keyframes spin-slow {
                    from { transform: translate(-50%, -50%) rotate(0deg); }
                    to { transform: translate(-50%, -50%) rotate(360deg); }
                }
                .animate-spin-slow { animation: spin-slow 18s linear infinite; }
            `}</style>
        </div>
    );
}

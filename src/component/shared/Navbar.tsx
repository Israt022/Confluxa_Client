"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
    CalendarRange,
    Menu,
    X,
    ArrowRight,
} from "lucide-react";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "border-b border-orange-100 bg-white/80 backdrop-blur-xl shadow-sm"
                    : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
                {/* Logo */}
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                    <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                        {/* Glow */}
                        <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                        {/* Icon */}
                        <CalendarRange
                            size={22}
                            className="relative z-10 text-white transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Decorative Circle */}
                        <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/30 blur-sm" />
                    </div>

                    <div className="leading-tight">
                        <h1 className="text-2xl font-black tracking-tight">
                            <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">
                                Confluxa
                            </span>
                        </h1>

                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
                            Event Management
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 lg:flex">
                    {navItems.map((item) => {
                        const active = pathname === item.href;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`relative text-sm font-medium transition-all duration-300 ${active
                                        ? "text-orange-500"
                                        : "text-slate-700 hover:text-orange-500"
                                    }`}
                            >
                                {item.name}

                                <span
                                    className={`absolute -bottom-1 left-0 h-[2px] bg-orange-500 transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
                                        }`}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Buttons */}
                <div className="hidden items-center gap-4 lg:flex">
                    <Link
                        href="/login"
                        className="font-medium text-slate-700 transition hover:text-orange-500"
                    >
                        Login
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-xl border border-orange-500 px-5 py-2.5 font-medium text-orange-500 transition hover:bg-orange-50"
                    >
                        Register
                    </Link>

                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
                    >
                        Explore
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="rounded-xl p-2 transition hover:bg-orange-100 lg:hidden"
                    aria-label="Toggle Menu"
                >
                    {mobileOpen ? (
                        <X className="text-slate-800" size={28} />
                    ) : (
                        <Menu className="text-slate-800" size={28} />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`overflow-hidden transition-all duration-300 lg:hidden ${mobileOpen ? "max-h-[600px]" : "max-h-0"
                    }`}
            >
                <div className="border-t border-orange-100 bg-white/95 px-5 py-6 backdrop-blur-xl">
                    <div className="space-y-2">
                        {navItems.map((item) => {
                            const active = pathname === item.href;

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`block rounded-xl px-4 py-3 text-base font-medium transition ${active
                                            ? "bg-orange-50 text-orange-500"
                                            : "text-slate-700 hover:bg-orange-50 hover:text-orange-500"
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-6 space-y-3">
                        <Link
                            href="/login"
                            className="block rounded-xl border border-slate-200 py-3 text-center font-medium text-slate-700 transition hover:border-orange-300 hover:text-orange-500"
                        >
                            Login
                        </Link>

                        <Link
                            href="/register"
                            className="block rounded-xl border border-orange-500 py-3 text-center font-medium text-orange-500 transition hover:bg-orange-50"
                        >
                            Register
                        </Link>

                        <Link
                            href="/events"
                            className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
                        >
                            Explore Events
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
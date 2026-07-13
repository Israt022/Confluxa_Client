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
import Logo from "./Logo";
import { authClient } from "@/lib/auth-client";
import { CgProfile } from "react-icons/cg";
import { Avatar, Dropdown, Label } from "@heroui/react";
import { BiLogOut } from "react-icons/bi";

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
    const pathName = usePathname();
    const { data: session } = authClient.useSession();
    const user = session?.user
    // console.log(user)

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
    const handleSignOut = async () => {
        await authClient.signOut();
    };
    if(pathName.includes('dashboard')){
        return null;
    }


    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "border-b border-orange-100 bg-white/80 backdrop-blur-xl shadow-sm"
                    : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                    
                    <Logo />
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
                {!user && <div className="hidden items-center gap-4 lg:flex">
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
                </div>}
                {user && (
                    <div className="hidden items-center gap-4 md:flex">
                    <Dropdown>
                        <Dropdown.Trigger className="rounded-full flex gap-2 items-center">
                        <Avatar size="sm" aria-label="Menu">
                            <Avatar.Image
                            referrerPolicy="no-referrer"
                            alt={user?.name ?? "User"}
                            src={user?.image ?? undefined}
                            />
                            <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                        </Avatar>
                        <p className="dark:text-white">{user?.name}</p>
                        </Dropdown.Trigger>
                        <Dropdown.Popover>
                        <div className="px-3 pt-3 pb-1">
                            <div className="flex items-center gap-2">
                            <Avatar size="sm">
                                <Avatar.Image alt={user?.name} src={user?.image ?? undefined} />
                                <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                            </Avatar>
                            <div className="flex flex-col gap-0">
                                <p className="text-sm dark:text-white leading-5 font-medium">
                                {user?.name}
                                </p>
                                <p className="text-xs leading-none text-muted">
                                {user?.email}
                                </p>
                            </div>
                            </div>
                        </div>
                        <Dropdown.Menu
                            onAction={(key) => console.log(`Selected: ${key}`)}
                        >

                            <Dropdown.Item id="copy-link" textValue="Copy link">
                            <CgProfile />
                            <Link href={`/dashboard/${(user as any).role}`}>
                                <Label>Dashboard</Label>
                            </Link>
                            </Dropdown.Item>

                            <Dropdown.Item
                            id="delete-file"
                            textValue="Delete file"
                            variant="danger"
                            onClick={handleSignOut}
                            >
                            <BiLogOut />
                            <Label>Logout</Label>
                            </Dropdown.Item>
                        </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown>
                    </div>
                )}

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

                    {!user && <div className="mt-6 space-y-3">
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
                    </div>}
                    {
                        user && (
                            <div className="mt-6 space-y-3">
                            <div className="rounded-xl bg-orange-50 p-4">
                                <p className="font-semibold text-slate-800">
                                {user?.name}
                                </p>
                                <p className="text-sm text-slate-500">
                                {user?.email}
                                </p>
                            </div>

                            <Link
                                href={`/dashboard/${(user as any).role}`}
                                className="flex items-center justify-center rounded-xl border border-orange-500 py-3 font-medium text-orange-500 transition hover:bg-orange-50"
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleSignOut}
                                className="w-full rounded-xl border border-red-500 py-3 font-medium text-red-500 transition hover:bg-red-50"
                            >
                                Logout
                            </button>
                            </div>
                        )
                        }
                </div>
            </div>
        </header>
    );
}
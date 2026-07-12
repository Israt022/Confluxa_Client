"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@heroui/react";
import { authClient, signIn } from "@/lib/auth-client";
import toast from "react-hot-toast";


export default function LoginPage() {

    const [showPassword, setShowPassword] = useState<boolean>(false);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        console.log({ email, password });

        const result = await authClient.signIn.email({
            email,
            password,
            callbackURL: "/",
        });

        if (result?.error) {
            toast.error(result.error.message || "Login failed!");
            return;
        }

        toast.success("Login successful!");
    };
    const handleGoogleSignin = async()=>{
        const res = await signIn.social({
            provider: "google",
        });
        console.log(process.env.NEXT_PUBLIC_BETTER_AUTH_URL)
        console.log(res, "google auth")
    }


    return (

        <section className="relative min-h-screen  flex items-center justify-center overflow-hidden bg-orange-50 px-6 pt-20">


            <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-orange-400/30 blur-[120px]" />

            <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-amber-300/30 blur-[120px]" />

            <div className="relative my-5 w-full max-w-md rounded-[32px] border border-orange-100 bg-white/90 p-8 shadow-2xl backdrop-blur">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-900">
                        Welcome Back
                    </h1>
                    <p className="mt-3 text-slate-600">
                        Login to manage your events with Confluxa
                    </p>
                </div>
                <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-5"
                >
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail
                                size={20}
                                className="absolute left-4 top-3.5 text-slate-400"
                            />
                            <input
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-xl border border-slate-200 py-3 pl-12 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Password
                        </label>
                        <div className="relative">
                            <Lock
                                size={20}
                                className="absolute left-4 top-3.5 text-slate-400"
                            />
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-3.5 text-slate-400"
                            >
                                {
                                    showPassword
                                    ?
                                    <EyeOff size={20}/>
                                    :
                                    <Eye size={20}/>
                                }
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-between text-sm">
                        <label className="flex items-center gap-2 text-slate-600">
                            <input
                                name="remember"
                                type="checkbox"
                            />
                            Remember me
                        </label>
                        <Link
                            href="#"
                            className="font-semibold text-orange-500"
                        >
                            Forgot Password?
                        </Link>
                    </div>
                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 font-bold text-white transition hover:scale-[1.02] hover:shadow-lg"
                    >
                        Login
                        <ArrowRight size={18}/>
                    </button>
                    {/* google login */}
                    {/* Divider */}
                    <div className="relative my-2">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                        </div>

                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white dark:bg-zinc-950 px-3 text-gray-500 ">
                            Or continue with
                            </span>
                        </div>
                    </div>

                        {/* Google Login */}
                        <Button onClick={handleGoogleSignin} className="w-full" variant="tertiary">
                            <FcGoogle />
                            Sign in with Google
                        </Button>
                </form>
                <p className="mt-8 text-center text-slate-600">

                    Don't have an account?
                    <Link
                        href="/register"
                        className="ml-2 font-bold text-orange-500"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </section>

    );
}
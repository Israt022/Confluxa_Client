"use client";

import Link from "next/link";
import { useState } from "react";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";
import toast from "react-hot-toast";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth-client";


export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    
    // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault();
    //     const formData = new FormData(e.currentTarget);
    //     const userData = Object.fromEntries(
    //         formData.entries()
    //     );
    //     console.log("Register Data:", userData);
    // };
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        console.log('User signup', name,email, password);

        const result = await authClient.signUp.email({
            name,
            email,
            password
        });

        if (result?.error) {
            toast.error(result.error.message || "Registration failed!");
            return;
        }

        toast.success("Registration successful!");
        redirect('/')
    };




    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-orange-50 px-6 pt-24 pb-5">
            <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-orange-400/30 blur-[120px]" />
            <div className="absolute right-10 bottom-10 h-72 w-72 rounded-full bg-amber-300/30 blur-[120px]" />
            <div className="relative w-full max-w-md rounded-[32px] border border-orange-100 bg-white/90 p-8 shadow-2xl backdrop-blur">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-900">
                        Create Account
                    </h1>
                    <p className="mt-3 text-slate-600">
                        Join Confluxa and manage your events
                    </p>
                </div>
                <form
                    onSubmit={onSubmit}
                    className="mt-8 space-y-5"
                >
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Full Name
                        </label>


                        <div className="relative">

                            <User
                                size={20}
                                className="absolute left-4 top-3.5 text-slate-400"
                            />
                            <input
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                required
                                className="w-full rounded-xl border border-slate-200 py-3 pl-12 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                            />
                        </div>
                    </div>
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
                                className="w-full rounded-xl border border-slate-200 py-3 pl-12 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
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
                                type={
                                    showPassword
                                    ? "text"
                                    : "password"
                                }
                                placeholder="Create password"
                                required
                                className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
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





                    <button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 font-bold text-white transition hover:scale-[1.02] hover:shadow-lg"
                    >

                        Create Account

                    </button>




                </form>





                <p className="mt-8 text-center text-slate-600">

                    Already have an account?


                    <Link
                        href="/login"
                        className="ml-2 font-bold text-orange-500"
                    >
                        Login
                    </Link>


                </p>




            </div>


        </section>

    );

}
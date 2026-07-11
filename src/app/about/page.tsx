"use client";

import Image from "next/image";
import Link from "next/link";
import { Award } from "lucide-react";

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative overflow-hidden pt-20">
                <div className="relative h-[65vh] min-h-[560px] max-h-[760px] overflow-hidden">
                    <Image
                        src="/banner/event7.jpg"
                        alt="About Confluxa"
                        fill
                        priority
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40" />

                    <div className="absolute left-24 top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[120px]" />

                    <div className="relative z-10 flex h-full items-center">
                        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">

                            <div className="mb-6 flex items-center gap-2 text-sm text-orange-300">
                                <Link href="/">Home</Link>
                                <span>/</span>
                                <span className="text-white">About</span>
                            </div>

                            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-medium text-orange-300 backdrop-blur">
                                <Award size={16} />
                                About Confluxa
                            </div>

                            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-tight text-white lg:text-6xl">
                                Creating Luxury Experiences That People Never Forget
                            </h1>

                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                                Confluxa is a premium event management company dedicated to
                                transforming ideas into unforgettable celebrations through
                                creativity, elegance, and flawless execution.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-24 bg-white">
                <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-9">

                    {/* Left Image */}

                    <div className="relative">
                        <img
                            src="/about/aboutUs.jpg"
                            alt="About Confluxa"
                            className="h-[560px] w-full rounded-3xl object-cover shadow-2xl"
                        />

                        <div className="absolute -bottom-8 -right-8 rounded-3xl bg-white p-8 shadow-2xl">
                            <h3 className="text-5xl font-black text-orange-500">
                                10+
                            </h3>

                            <p className="mt-2 text-slate-600">
                                Years Creating
                                <br />
                                Luxury Events
                            </p>
                        </div>
                    </div>

                    {/* Right Content */}

                    <div>

                        <p className="font-semibold uppercase tracking-[.35em] text-orange-500">
                            OUR STORY
                        </p>

                        <h2 className="mt-4 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
                            Passion, Creativity &
                            Excellence Behind Every Celebration
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Confluxa was founded with one simple vision—to transform ordinary
                            events into extraordinary experiences. Our team combines creative
                            design, strategic planning, and flawless execution to deliver
                            celebrations that reflect every client's unique story.
                        </p>

                        <p className="mt-5 leading-8 text-slate-600">
                            Whether it's an intimate wedding, a corporate conference, or a
                            large-scale gala, we focus on every detail so our clients can enjoy
                            unforgettable moments without stress.
                        </p>

                        <div className="mt-10 grid grid-cols-2 gap-8">

                            <div>
                                <h3 className="text-4xl font-black text-orange-500">
                                    500+
                                </h3>

                                <p className="mt-2 text-slate-600">
                                    Successful Events
                                </p>
                            </div>

                            <div>
                                <h3 className="text-4xl font-black text-orange-500">
                                    50K+
                                </h3>

                                <p className="mt-2 text-slate-600">
                                    Happy Guests
                                </p>
                            </div>

                            <div>
                                <h3 className="text-4xl font-black text-orange-500">
                                    120+
                                </h3>

                                <p className="mt-2 text-slate-600">
                                    Corporate Clients
                                </p>
                            </div>

                            <div>
                                <h3 className="text-4xl font-black text-orange-500">
                                    98%
                                </h3>

                                <p className="mt-2 text-slate-600">
                                    Client Satisfaction
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck } from "lucide-react";

const ServicesPage = () => {
    return (
        <>
            <div className="pt-20">
                {/* Hero */}
                <section className="relative h-[65vh] min-h-[560px] max-h-[760px] overflow-hidden">
                    <div >
                        <Image
                            src="/banner/event6.jpg"
                            alt="Services"
                            fill
                            priority
                            className="object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0
            bg-gradient-to-r
            from-black
            via-black/70
            to-black/30" />

                        {/* Orange Glow */}
                        <div className="absolute left-20 top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[120px]" />

                        <div className="relative z-10 flex h-full items-center">
                            <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">

                                {/* Breadcrumb */}

                                <div className="mb-6 flex items-center gap-2 text-sm text-orange-300">
                                    <Link href="/" className="hover:text-orange-400">
                                        Home
                                    </Link>

                                    <span>/</span>

                                    <span className="text-white">
                                        Services
                                    </span>
                                </div>

                                {/* Badge */}

                                <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-medium text-orange-300 backdrop-blur">
                                    <BadgeCheck size={16} />
                                    Premium Event Solutions
                                </div>

                                {/* Heading */}

                                <h1 className="mt-7 max-w-3xl text-5xl font-black leading-tight text-white lg:text-6xl">
                                    Luxury Event Services Crafted For Every Celebration
                                </h1>

                                {/* Description */}

                                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                                    From elegant weddings to premium corporate events,
                                    Confluxa delivers world-class planning, creative design,
                                    and flawless execution that transforms every occasion into
                                    an unforgettable experience.
                                </p>

                                {/* Buttons */}

                                <div className="mt-10 flex flex-wrap gap-5">
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-4 font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,.35)] transition hover:-translate-y-1"
                                    >
                                        Book Consultation
                                        <ArrowRight size={18} />
                                    </Link>

                                    <Link
                                        href="/events"
                                        className="rounded-xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white hover:text-black"
                                    >
                                        Browse Events
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Next Section Placeholder */}

                <section className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center">
                            <p className="font-semibold uppercase tracking-[0.35em] text-orange-500">
                                OUR SERVICES
                            </p>

                            <h2 className="mt-4 text-4xl font-black text-slate-900">
                                Exceptional Experiences Start Here
                            </h2>

                            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                                Explore our premium event management services designed to
                                make every celebration elegant, seamless, and memorable.
                            </p>
                        </div>
                    </div>
                </section>
                <section className="py-24 bg-orange-50/40">
                    <div className="mx-auto max-w-7xl px-6 lg:px-9">

                        <div className="grid items-center gap-16 lg:grid-cols-2">

                            {/* Left */}

                            <div>
                                <p className="font-semibold uppercase tracking-[0.35em] text-orange-500">
                                    WHAT WE OFFER
                                </p>

                                <h2 className="mt-4 text-4xl font-black leading-tight text-slate-900">
                                    Complete Event Management Under One Roof
                                </h2>

                                <p className="mt-6 leading-8 text-slate-600">
                                    At Confluxa, we deliver premium event planning services tailored
                                    to your vision. From luxury weddings and corporate conferences to
                                    private celebrations, our experienced team ensures every detail is
                                    handled with creativity, precision, and professionalism.
                                </p>

                                <p className="mt-5 leading-8 text-slate-600">
                                    Our goal is simple—create memorable experiences that leave lasting
                                    impressions while allowing you to enjoy every moment without stress.
                                </p>

                                <div className="mt-10 grid grid-cols-2 gap-5">

                                    <div>
                                        <h3 className="text-3xl font-black text-orange-500">
                                            500+
                                        </h3>

                                        <p className="mt-2 text-slate-600">
                                            Events Successfully Delivered
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl font-black text-orange-500">
                                            10+
                                        </h3>

                                        <p className="mt-2 text-slate-600">
                                            Years of Experience
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl font-black text-orange-500">
                                            50K+
                                        </h3>

                                        <p className="mt-2 text-slate-600">
                                            Happy Guests
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl font-black text-orange-500">
                                            24/7
                                        </h3>

                                        <p className="mt-2 text-slate-600">
                                            Dedicated Support
                                        </p>
                                    </div>

                                </div>
                            </div>

                            {/* Right */}

                            <div className="relative">

                                <img
                                    src="/banner/event5.jpg"
                                    alt="Luxury Event"
                                    className="h-[550px] w-full rounded-3xl object-cover shadow-2xl"
                                />

                                <div className="absolute bottom-8 left-8 rounded-2xl bg-white p-6 shadow-xl">
                                    <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                                        Premium Experience
                                    </p>

                                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                        Elegant Planning,
                                        <br />
                                        Flawless Execution
                                    </h3>
                                </div>

                            </div>

                        </div>

                    </div>
                </section>
            </div>
        </>
    );
};

export default ServicesPage;
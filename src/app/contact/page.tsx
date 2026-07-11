"use client";

import Image from "next/image";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import {
    MapPin,
    Phone,
    Mail,
    Clock3,
} from "lucide-react";
export default function ContactPage() {
    return (
        <>
            {/* Hero */}

            <section className="relative overflow-hidden pt-20">
                <div className="relative h-[65vh] min-h-[560px] max-h-[760px] overflow-hidden">

                    <Image
                        src="/contact.png"
                        alt="Contact"
                        fill
                        priority
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40" />

                    <div className="absolute left-24 top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[120px]" />

                    <div className="relative z-10 flex h-full items-center">
                        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">

                            {/* Breadcrumb */}

                            <div className="mb-6 flex items-center gap-2 text-sm text-orange-300">
                                <Link href="/">Home</Link>

                                <span>/</span>

                                <span className="text-white">
                                    Contact
                                </span>
                            </div>

                            {/* Badge */}

                            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-medium text-orange-300 backdrop-blur">
                                <PhoneCall size={16} />
                                Get In Touch
                            </div>

                            {/* Heading */}

                            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-tight text-white lg:text-6xl">
                                Let's Plan Your Next Extraordinary Event
                            </h1>

                            {/* Description */}

                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                                Whether you're planning a wedding, corporate event, or
                                private celebration, our team is ready to help create an
                                unforgettable experience.
                            </p>

                        </div>
                    </div>
                </div>
            </section>
            {/* Contact Section */}
            <section className="py-24">

                {/* Heading */}
                <div className="mx-auto max-w-7xl px-6 lg:px-9">

                    <div className="mb-14 text-center">

                        <p className="font-semibold uppercase tracking-[.35em] text-orange-500">
                            CONTACT US
                        </p>

                        <h2 className="mt-4 text-4xl font-black text-slate-900">
                            We'd Love To Hear From You
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                            Have questions or want to discuss your event? Send us a
                            message and our team will get back to you shortly.
                        </p>

                    </div>

                </div>
                {/* Contact Info + Form */}
                <div className="mx-auto max-w-7xl px-6 lg:px-9">
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* Left Side - Contact Information */}
                        <div>
                            <p className="font-semibold uppercase tracking-[.35em] text-orange-500">
                                GET IN TOUCH
                            </p>
                            <h2 className="mt-4 text-4xl font-black text-slate-900">
                                Let's Start Planning Together
                            </h2>
                            <p className="mt-5 leading-8 text-slate-600">
                                Whether you're planning a wedding, corporate conference,
                                or private celebration, our team is here to guide you
                                every step of the way.
                            </p>
                            <div className="mt-12 space-y-7">
                                {/* Address */}
                                <div className="flex items-start gap-5">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            Office Address
                                        </h3>

                                        <p className="mt-1 leading-7 text-slate-600">
                                            123 Gulshan Avenue,
                                            <br />
                                            Dhaka 1212, Bangladesh
                                        </p>
                                    </div>
                                </div>
                                {/* Phone */}
                                <div className="flex items-start gap-5">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                                        <Phone size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            Phone Number
                                        </h3>

                                        <p className="mt-1 text-slate-600">
                                            +880 123456789
                                        </p>
                                    </div>

                                </div>
                                {/* Email */}
                                <div className="flex items-start gap-5">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                                        <Mail size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            Email Address
                                        </h3>

                                        <p className="mt-1 text-slate-600">
                                            hello@confluxa.com
                                        </p>
                                    </div>

                                </div>
                                {/* Hours */}
                                <div className="flex items-start gap-5">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                                        <Clock3 size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            Working Hours
                                        </h3>

                                        <p className="mt-1 leading-7 text-slate-600">
                                            Monday - Friday : 9:00 AM - 7:00 PM
                                            <br />
                                            Saturday : 10:00 AM - 5:00 PM
                                        </p>

                                    </div>

                                </div>
                            </div>
                        </div>
                        {/* Right Side - Form */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
                            <h3 className="text-2xl font-black text-slate-900">
                                Send Us A Message
                            </h3>
                            <p className="mt-3 text-slate-600">
                                Fill out the form and our team will contact you soon.
                            </p>
                            <form className="mt-8 space-y-5">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full rounded-xl border border-slate-200 px-5 py-3 outline-none focus:border-orange-500"
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full rounded-xl border border-slate-200 px-5 py-3 outline-none focus:border-orange-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Phone Number"
                                    className="w-full rounded-xl border border-slate-200 px-5 py-3 outline-none focus:border-orange-500"
                                />
                                <textarea
                                    rows={5}
                                    placeholder="Your Message"
                                    className="w-full rounded-xl border border-slate-200 px-5 py-3 outline-none focus:border-orange-500"
                                />
                                <button
                                    className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white hover:bg-orange-600"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
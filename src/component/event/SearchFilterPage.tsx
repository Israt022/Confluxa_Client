"use client";

import { useState } from "react";
import EventCard from "./EventCard";

const demoEvents = [
    {
        id: 1,
        title: "Luxury Wedding Ceremony",
        category: "Wedding",
        date: "2026-08-15",
        location: "Dhaka"
    },
    {
        id: 2,
        title: "Corporate Business Meetup",
        category: "Corporate",
        date: "2026-09-10",
        location: "Chittagong"
    },
    {
        id: 3,
        title: "Birthday Celebration",
        category: "Private",
        date: "2026-10-05",
        location: "Sylhet"
    }
];

const SearchFilterPage = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    const handleSearch = () => {
        const filterData = {
            search,
            category,
            date
        };
        console.log("Filter Data:", filterData);
    };
    return (
        <section className="py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-9">
                {/* Heading */}
                <div className="text-center mb-12">
                    <p className="uppercase tracking-[.3em] text-orange-500 font-semibold">
                        Events
                    </p>
                    <h1 className="mt-4 text-4xl font-black text-slate-900">
                        Explore Our Events
                    </h1>
                    <p className="mt-4 text-slate-600">
                        Find your perfect event by searching and filtering.
                    </p>
                </div>
                {/* Filter Section */}
                <div className="rounded-3xl bg-white p-8 shadow-lg border">
                    <div className="grid gap-5 md:grid-cols-3">
                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search by event title..."
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                            className="rounded-xl border px-5 py-3 outline-none focus:border-orange-500"
                        />
                        {/* Category */}
                        <select
                            value={category}
                            onChange={(e)=>setCategory(e.target.value)}
                            className="rounded-xl border px-5 py-3 outline-none"
                        >
                            <option value="">
                                All Categories
                            </option>
                            <option value="Wedding">
                                Wedding
                            </option>
                            <option value="Corporate">
                                Corporate
                            </option>
                            <option value="Corporate">
                                Birthday
                            </option>
                            <option value="Corporate">
                                Concert
                            </option>
                            <option value="Corporate">
                                Conference
                            </option>
                            <option value="Private">
                                Festival
                            </option>
                        </select>
                        {/* Date */}
                        <input
                            type="date"
                            value={date}
                            onChange={(e)=>setDate(e.target.value)}
                            className="rounded-xl border px-5 py-3"
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        className="mt-6 rounded-xl bg-orange-500 px-8 py-3 font-bold text-white hover:bg-orange-600"
                    >
                        Search Event
                    </button>
                </div>
                {/* Event Cards */}
                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {
                        demoEvents.map(event=>(
                            <EventCard
                                key={event.id}
                                event={event}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    );
};
export default SearchFilterPage;
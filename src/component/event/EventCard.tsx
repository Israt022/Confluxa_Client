type Event = {
    id: number;
    title: string;
    category: string;
    date: string;
    location: string;
};


interface EventCardProps {
    event: Event;
}


const EventCard = ({ event }: EventCardProps) => {

    return (
        <div className="rounded-3xl border bg-white p-6 lg:px-9 shadow-md hover:shadow-xl transition">

            <div className="h-40 rounded-2xl bg-orange-100 flex items-center justify-center">
                <span className="text-orange-500 font-bold">
                    Event Image
                </span>
            </div>


            <h3 className="mt-6 text-xl font-black text-slate-900">
                {event.title}
            </h3>


            <p className="mt-3 text-slate-600">
                Category: {event.category}
            </p>


            <p className="text-slate-600">
                Date: {event.date}
            </p>


            <p className="text-slate-600">
                Location: {event.location}
            </p>

        </div>
    );
};


export default EventCard;
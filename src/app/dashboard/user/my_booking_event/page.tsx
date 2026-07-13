import { getMyEvents, getEventById } from "@/lib/action/events";
import EventCard from "@/component/event/EventCard";

const MyBookingEvent = async () => {

  const bookings = await getMyEvents();

  const events = await Promise.all(
    bookings.map(async (booking:any) => {
      const event = await getEventById(booking.eventId);
      return event;
    })
  );


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {
        events.map((event:any)=>(
          <EventCard
            key={event._id}
            event={event}
          />
        ))
      }

    </div>
  );
};

export default MyBookingEvent;
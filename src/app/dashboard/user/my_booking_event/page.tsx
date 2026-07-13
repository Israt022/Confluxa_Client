import { getMyEvents, getEventById } from "@/lib/action/events";
import BookingEventList from "@/component/event/BookingEventList";

const MyBookingEvent = async () => {

  const bookings = await getMyEvents();

  const events = await Promise.all(
    bookings.map(async (booking:any) => {
      const event = await getEventById(booking.eventId);
      return {
        ...event,
        bookingId: booking._id,
      };
    })
  );


  return (
    <BookingEventList events={events} />
  );
};

export default MyBookingEvent;
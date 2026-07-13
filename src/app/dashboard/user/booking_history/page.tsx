import { Clock3, Construction } from "lucide-react";

const BookingHistory = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-xl rounded-2xl border border-orange-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
          <Construction className="h-10 w-10 text-orange-500" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Booking History
        </h1>

        <p className="mt-4 text-gray-600 leading-7">
          This feature is currently under development. Soon you'll be able to
          view your complete booking history, including past events, booking
          dates, and activity details.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-100 px-5 py-2 text-sm font-medium text-orange-600">
          <Clock3 className="h-4 w-4" />
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default BookingHistory;
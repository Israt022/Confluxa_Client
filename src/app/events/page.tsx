import SearchFilterPage from "@/component/event/SearchFilterPage";
import { getEvents } from "@/lib/api/event";

interface EventPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    date?: string;
    sort?: string;
    page?: string;
  }>;
}

const EventPage = async ({ searchParams }: EventPageProps) => {
  const filters = await searchParams;

  const filterObj = {
    ...filters,
    page: String(filters.page || "1"),
  };

  const queryString = new URLSearchParams(filterObj).toString();

  const eventData = await getEvents(queryString);

  console.log(eventData);

  return (
    <div>
      <SearchFilterPage
        events={eventData.events}
        total={eventData.total}
        totalPages={eventData.totalPages}
        currentPage={eventData.currentPage}
      />
    </div>
  );
};

export default EventPage;
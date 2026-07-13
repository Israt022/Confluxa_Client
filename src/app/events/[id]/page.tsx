import EventDetailsCard from '@/component/event/EventDetailsCard';
import { getEventById } from '@/lib/action/events';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react'

interface EventDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const EventDetailsPage = async ({ params }: EventDetailsPageProps) => {
    const {id} = await params;
    const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }
  const event = await getEventById(id);
  console.log(event,'id page');

  return (
    <div className='my-14'>
      <EventDetailsCard event={event} />
    </div>
  )
}

export default EventDetailsPage

import AddEvent from '@/component/dashboard/organizer/AddEvent'
import { getUserSession } from '@/lib/core/session';
import React from 'react'

const AddEventPage = async() => {
    const user = await getUserSession();
  return (
    <div>
      <AddEvent user={user} />
    </div>
  )
}

export default AddEventPage

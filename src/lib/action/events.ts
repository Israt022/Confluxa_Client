'use server';
import { getTokenServer } from "../getTokenServer";

// add ticket
const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;


export const addEvent = async(events: any) => {
    const token = await getTokenServer();
    // console.log(token, "event jwt token")
    const res = await fetch(`${baseUrl}/events`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            authorization : `Bearer ${token}`
        },
        body: JSON.stringify(events),
    });
    
    const data = await res.json();
    return data;
}
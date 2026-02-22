import { NextResponse } from "next/server";
import { getAllEvents } from "@/lib/server/eventService";

export async function GET() {
  const events = await getAllEvents();
  return NextResponse.json(events);
}

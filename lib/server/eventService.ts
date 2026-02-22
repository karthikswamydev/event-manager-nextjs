import { prisma } from "./db";

export async function getAllEvents() {
  return prisma.event.findMany({
    include: {
      creator: { select: { name: true, email: true } },
      attendees: { select: { id: true, email: true } },
    },
    orderBy: { date: "asc" },
  });
}

export async function getEventById(id: string) {
  return prisma.event.findUnique({
    where: { id },
    include: {
      creator: { select: { name: true, email: true } },
      attendees: { select: { email: true, status: true } },
    },
  });
}

export async function createEvent(data: {
  title: string;
  description: string;
  date: Date;
  location: string;
  capacity: number;
  type?: string;
  createdBy: string;
}) {
  return prisma.event.create({ data });
}

export async function registerAttendee(eventId: string, email: string) {
  return prisma.attendee.create({
    data: { eventId, email, status: "registered" },
  });
}

export async function getAttendeeCount(eventId: string) {
  return prisma.attendee.count({ where: { eventId } });
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createEvent } from "./eventService";
import { prisma } from "./db";

export async function createEventAction(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const date = formData.get("date") as string;
  const location = formData.get("location") as string;
  const capacity = parseInt(formData.get("capacity") as string);
  const type = formData.get("type") as string;

  // Get or create default user
  let user = await prisma.user.findUnique({
    where: { email: "admin@example.com" },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        id: "admin-user-id",
        name: "Admin User",
        email: "admin@example.com",
      },
    });
  }

  await createEvent({
    title,
    description,
    date: new Date(date),
    location,
    capacity,
    type,
    createdBy: user.id,
  });

  revalidatePath("/events");
  redirect("/events");
}

export async function deleteEventAction(eventId: string) {
  await prisma.event.delete({
    where: { id: eventId },
  });

  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
}

export async function registerForEventAction(eventId: string, ticketCount: number = 1) {
  try {
    const userEmail = "user@example.com";

    const existing = await prisma.attendee.findUnique({
      where: {
        eventId_email: {
          eventId,
          email: userEmail,
        },
      },
    });

    if (existing) {
      return { success: false, message: "Already registered" };
    }

    await prisma.attendee.create({
      data: {
        eventId,
        email: userEmail,
        ticketCount,
      },
    });

    revalidatePath(`/events/${eventId}`);
    revalidatePath("/events");
    revalidatePath("/dashboard");

    return { success: true, message: "Successfully registered" };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, message: `Registration failed: ${error instanceof Error ? error.message : 'Unknown error'}` };
  }
}

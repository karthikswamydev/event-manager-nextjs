import { prisma } from "@/lib/server/db";
import TicketCard from "@/components/TicketCard";

export default async function BookingsPage() {
  const userEmail = "user@example.com";

  const bookings = await prisma.attendee.findMany({
    where: { email: userEmail },
    include: {
      event: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">My Bookings</h1>
          <p className="text-sm text-gray-600">
            {bookings.length} {bookings.length === 1 ? "booking" : "bookings"}
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
              />
            </svg>
            <p className="text-gray-500 text-lg">No tickets yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map((booking) => (
              <TicketCard
                key={booking.id}
                event={booking.event}
                ticketCount={booking.ticketCount}
                registrationDate={booking.createdAt}
                confirmationId={booking.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

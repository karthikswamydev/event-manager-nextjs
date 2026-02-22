export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  capacity: number;
  registered: number;
}

const events: Event[] = [
  {
    id: "1",
    title: "Next.js Conference 2024",
    date: "2024-06-15",
    location: "San Francisco, CA",
    description: "Annual Next.js conference featuring the latest updates and best practices.",
    capacity: 500,
    registered: 342,
  },
  {
    id: "2",
    title: "React Summit",
    date: "2024-07-20",
    location: "New York, NY",
    description: "The biggest React conference of the year with industry leaders.",
    capacity: 800,
    registered: 654,
  },
  {
    id: "3",
    title: "TypeScript Workshop",
    date: "2024-08-10",
    location: "Austin, TX",
    description: "Hands-on workshop covering advanced TypeScript patterns.",
    capacity: 100,
    registered: 87,
  },
];

export async function getEvents(): Promise<Event[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return events;
}

export async function getEventById(id: string): Promise<Event | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return events.find((event) => event.id === id);
}

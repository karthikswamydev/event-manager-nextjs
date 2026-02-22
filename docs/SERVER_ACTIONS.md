
# Server Actions vs REST APIs

## Implementation Comparison

### Server Actions (Used in this project)
```tsx
// lib/server/actions.ts
"use server";
export async function createEventAction(formData: FormData) {
  await createEvent({ /* data */ });
  revalidatePath("/events");
  redirect("/events");
}

// components/CreateEventForm.tsx
"use client";
export default function CreateEventForm() {
  return <form action={createEventAction}>...</form>;
}
```

### Traditional REST API
```tsx
// app/api/events/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  await createEvent(data);
  return NextResponse.json({ success: true });
}

// components/CreateEventForm.tsx
"use client";
export default function CreateEventForm() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/events", { method: "POST", body: JSON.stringify(data) });
    router.push("/events");
  };
  return <form onSubmit={handleSubmit}>...</form>;
}
```

## Advantages of Server Actions

### 1. **Progressive Enhancement**
- Forms work without JavaScript enabled
- Server Actions use native HTML form submission
- REST APIs require client-side JavaScript

### 2. **Less Boilerplate**
- No need to create API routes
- No manual fetch() calls
- No JSON serialization/deserialization
- Direct function calls from client to server

### 3. **Type Safety**
- Direct TypeScript function imports
- End-to-end type checking
- REST APIs lose type safety at HTTP boundary

### 4. **Built-in Cache Revalidation**
- `revalidatePath()` and `revalidateTag()` built-in
- Automatic ISR/SSR cache invalidation
- REST APIs require manual cache management

### 5. **Better DX (Developer Experience)**
- Single file for action logic
- No routing configuration
- Cleaner component code
- Less context switching

### 6. **Security**
- Automatic CSRF protection
- No exposed API endpoints
- Server-only code guaranteed

### 7. **Performance**
- Reduced client bundle size (no fetch logic)
- Optimized data transfer
- Automatic request deduplication

## When to Use Each

### Use Server Actions for:
- Form submissions
- Mutations (create, update, delete)
- Actions triggered by user interactions
- Internal application logic

### Use REST APIs for:
- Public APIs for external consumers
- Webhooks from third-party services
- Mobile app backends
- Non-Next.js clients

## Key Takeaway

Server Actions eliminate the need for API routes in most Next.js applications, providing a simpler, type-safe, and more performant way to handle server-side mutations.

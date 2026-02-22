"use client";

import { useState } from "react";
import { registerForEventAction } from "@/lib/server/actions";

export default function RegisterButton({ eventId }: { eventId: string }) {
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    const result = await registerForEventAction(eventId);
    setLoading(false);
    
    if (result.success) {
      setRegistered(true);
    }
  };

  return (
    <button
      onClick={handleRegister}
      disabled={registered || loading}
      className={`w-full sm:w-auto px-8 py-3.5 rounded-lg font-semibold transition-all shadow-sm ${
        registered
          ? "bg-emerald-600 text-white cursor-not-allowed"
          : loading
          ? "bg-blue-400 text-white cursor-wait"
          : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
      }`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Registering...
        </span>
      ) : registered ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Successfully Registered
        </span>
      ) : (
        "Register for Event"
      )}
    </button>
  );
}

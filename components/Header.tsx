"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              EventHub
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                pathname === "/" 
                  ? "text-blue-600 font-semibold" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Home
            </Link>
            <Link
              href="/events"
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith("/events") 
                  ? "text-blue-600 font-semibold" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Events
            </Link>
            <Link
              href="/bookings"
              className={`text-sm font-medium transition-colors ${
                pathname === "/bookings" 
                  ? "text-blue-600 font-semibold" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              My Tickets
            </Link>
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition-colors ${
                pathname === "/dashboard" 
                  ? "text-blue-600 font-semibold" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Dashboard
            </Link>
          </nav>

          {/* CTA Button / User Avatar */}
          {isHome ? (
            <Link
              href="/events/create"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Create Event</span>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/events/create"
                className="hidden sm:inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create Event
              </Link>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-semibold text-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                U
              </div>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center gap-6 pb-4">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/" 
                ? "text-blue-600 font-semibold" 
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Home
          </Link>
          <Link
            href="/events"
            className={`text-sm font-medium transition-colors ${
              pathname.startsWith("/events") 
                ? "text-blue-600 font-semibold" 
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Events
          </Link>
          <Link
            href="/bookings"
            className={`text-sm font-medium transition-colors ${
              pathname === "/bookings" 
                ? "text-blue-600 font-semibold" 
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Tickets
          </Link>
          <Link
            href="/dashboard"
            className={`text-sm font-medium transition-colors ${
              pathname === "/dashboard" 
                ? "text-blue-600 font-semibold" 
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { createEventAction } from "@/lib/server/actions";

export default function CreateEventForm() {
  return (
    <form action={createEventAction} className="space-y-8">
      {/* Event Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-gray-900 mb-2">
          Event Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          required
          placeholder="Enter your event name"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Event Type */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Event Type
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="CONFERENCE" required className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">🎤</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Conference</span>
            </div>
          </label>

          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="MUSIC_FESTIVAL" className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">🎵</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Music Festival</span>
            </div>
          </label>

          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="BOOK_FAIR" className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">📚</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Book Fair</span>
            </div>
          </label>

          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="EXHIBITION" className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">🎨</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Exhibition</span>
            </div>
          </label>

          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="SPORTS" className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">⚽</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Sports</span>
            </div>
          </label>

          <label className="relative flex items-center justify-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
            <input type="radio" name="type" value="COMMUNITY" className="sr-only peer" />
            <div className="text-center">
              <div className="text-2xl mb-1">👥</div>
              <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-blue-600">Community</span>
            </div>
          </label>
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-gray-900 mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          placeholder="Tell attendees what your event is about..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Date and Capacity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="date" className="block text-sm font-semibold text-gray-900 mb-2">
            Event Date
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              id="date"
              name="date"
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="capacity" className="block text-sm font-semibold text-gray-900 mb-2">
            Capacity
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <input
              type="number"
              id="capacity"
              name="capacity"
              required
              min="1"
              placeholder="100"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="block text-sm font-semibold text-gray-900 mb-2">
          Location
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <input
            type="text"
            id="location"
            name="location"
            required
            placeholder="City, State or Venue Name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Event
        </button>
      </div>
    </form>
  );
}

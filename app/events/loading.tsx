import EventCardSkeleton from "@/components/EventCardSkeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Skeleton */}
        <div className="mb-12">
          <div className="mb-8">
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <div className="h-12 w-80 bg-gray-200 rounded animate-pulse mb-3"></div>
              <div className="h-6 w-96 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="hidden sm:block h-10 w-36 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>

        {/* Events Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <EventCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

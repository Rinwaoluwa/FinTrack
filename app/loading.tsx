import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="p-6 space-y-6 animate-fade-in-up">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-8 w-48 animate-shimmer" />
          <Skeleton className="h-6 w-16 animate-shimmer" style={{ animationDelay: "100ms" }} />
        </div>
        <Skeleton className="h-10 w-24 animate-shimmer" style={{ animationDelay: "200ms" }} />
      </div>

      {/* Avatars skeleton */}
      <div className="flex items-center space-x-3">
        <div className="flex -space-x-2">
          <Skeleton className="h-8 w-8 rounded-full animate-shimmer" style={{ animationDelay: "300ms" }} />
          <Skeleton className="h-8 w-8 rounded-full animate-shimmer" style={{ animationDelay: "400ms" }} />
          <Skeleton className="h-8 w-8 rounded-full animate-shimmer" style={{ animationDelay: "500ms" }} />
        </div>
        <Skeleton className="h-4 w-32 animate-shimmer" style={{ animationDelay: "600ms" }} />
      </div>

      {/* Tabs skeleton */}
      <Skeleton className="h-10 w-64 animate-shimmer" style={{ animationDelay: "700ms" }} />

      {/* Summary cards skeleton */}
      <div>
        <Skeleton className="h-6 w-24 mb-4 animate-shimmer" style={{ animationDelay: "800ms" }} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="p-6 bg-gray-50 rounded-lg space-y-3 animate-fade-in-scale hover-lift transition-all-smooth"
              style={{ animationDelay: `${900 + i * 100}ms` }}
            >
              <Skeleton className="h-4 w-24 animate-shimmer" />
              <Skeleton className="h-8 w-32 animate-shimmer" />
              <Skeleton className="h-3 w-16 animate-shimmer" />
            </div>
          ))}
        </div>
      </div>

      {/* Table skeleton */}
      <div className="space-y-4">
        <div
          className="border rounded-lg p-4 space-y-3 animate-fade-in-scale hover-lift transition-all-smooth"
          style={{ animationDelay: "1300ms" }}
        >
          <div className="flex space-x-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton
                key={i}
                className="h-4 flex-1 animate-shimmer"
                style={{ animationDelay: `${1400 + i * 50}ms` }}
              />
            ))}
          </div>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="flex space-x-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <Skeleton
                  key={j}
                  className="h-4 flex-1 animate-shimmer"
                  style={{ animationDelay: `${1700 + i * 100 + j * 20}ms` }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

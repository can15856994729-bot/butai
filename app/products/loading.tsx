export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="animate-pulse">
        {/* Title */}
        <div className="h-14 w-72 bg-white/5 mb-10 rounded" />

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10">
          {/* Sidebar skeleton */}
          <div className="hidden lg:block space-y-4">
            <div className="h-3 w-20 bg-white/5 rounded" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-3 w-full bg-white/5 rounded" />
            ))}
            <div className="h-px bg-border mt-6 mb-4" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-8 w-full bg-white/5 rounded" />
            ))}
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[3/4] bg-white/5" />
                <div className="h-3 w-3/4 bg-white/5 rounded" />
                <div className="h-3 w-1/3 bg-white/5 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MatchLoading() {
  return (
    <div className="mx-auto max-w-4xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mx-auto max-w-xl overflow-hidden rounded-lg border border-stone-200 bg-white">
        {/* Header skeleton */}
        <div className="flex items-center border-b border-stone-100 bg-stone-50 px-3 py-2.5 sm:px-5 sm:py-3">
          <div className="h-3 w-3 rounded bg-stone-200" />
          <div className="mx-auto h-3 w-32 rounded bg-stone-200" />
          <div className="h-3 w-3" />
        </div>

        {/* Scoreboard skeleton */}
        <div className="px-3 py-8 sm:px-5 sm:py-12">
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <div className="flex flex-1 flex-col items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-stone-100 sm:h-14 sm:w-14" />
              <div className="h-3 w-20 rounded bg-stone-100 sm:w-28" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-16 rounded bg-stone-100 sm:h-12 sm:w-24" />
              <div className="h-4 w-12 rounded-full bg-stone-100" />
            </div>
            <div className="flex flex-1 flex-col items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-stone-100 sm:h-14 sm:w-14" />
              <div className="h-3 w-20 rounded bg-stone-100 sm:w-28" />
            </div>
          </div>
        </div>

        {/* Info skeleton */}
        <div className="mx-4 border-t border-stone-100 sm:mx-5" />
        <div className="px-4 py-4 sm:px-5">
          <div className="mx-auto h-3 w-48 rounded bg-stone-100" />
        </div>
      </div>
    </div>
  );
}

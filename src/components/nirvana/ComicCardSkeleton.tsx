'use client';

export default function ComicCardSkeleton() {
  return (
    <div className="group animate-pulse">
      <div className="relative aspect-[3/4] bg-zinc-900 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
      </div>
      <div className="mt-2.5 space-y-2">
        <div className="h-4 bg-zinc-800 rounded-md w-4/5" />
        <div className="h-3 bg-zinc-800/60 rounded-md w-1/2" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="w-full h-[280px] sm:h-[380px] lg:h-[440px] bg-zinc-900 rounded-2xl overflow-hidden animate-pulse">
      <div className="w-full h-full bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900" />
    </div>
  );
}

export function ChapterListItemSkeleton() {
  return (
    <div className="h-12 bg-zinc-900 rounded-lg animate-pulse" />
  );
}

export function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-48 md:w-64 aspect-[3/4] bg-zinc-900 rounded-xl shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-8 bg-zinc-800 rounded-lg w-3/4" />
          <div className="h-4 bg-zinc-800/60 rounded-md w-1/3" />
          <div className="h-4 bg-zinc-800/60 rounded-md w-1/2" />
          <div className="h-4 bg-zinc-800/60 rounded-md w-1/4" />
          <div className="flex gap-2 mt-4">
            {[1,2,3,4].map(i => <div key={i} className="h-7 w-20 bg-zinc-800 rounded-full" />)}
          </div>
          <div className="h-20 bg-zinc-900/50 rounded-lg mt-4" />
        </div>
      </div>
    </div>
  );
}

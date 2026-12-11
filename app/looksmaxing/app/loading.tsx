export default function LooksmaxingAppLoading() {
  return (
    <div className="flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-[#0B090E] text-zinc-100">
      {/* Desktop Header Skeleton */}
      <div className="hidden w-full border-b border-white/10 px-6 py-3.5 md:block">
        <div className="mx-auto flex w-full max-w-[1040px] items-center justify-between">
          <div className="h-9 w-28 animate-pulse rounded-full bg-zinc-900" />
          <div className="h-10 w-72 animate-pulse rounded-full bg-zinc-900" />
          <div className="w-28" aria-hidden="true" />
        </div>
      </div>

      {/* Mobile Top Row Skeleton */}
      <div className="mx-auto flex w-full max-w-[440px] items-center justify-between px-4 pt-3 md:hidden">
        <div className="h-6 w-24 animate-pulse rounded-full bg-zinc-900" />
        <div className="w-6" aria-hidden="true" />
      </div>

      {/* Main Scan Studio Skeleton */}
      <div className="mx-auto my-auto grid w-full max-w-[390px] items-center gap-8 px-4 py-4 md:max-w-[920px] md:grid-cols-[minmax(320px,380px)_minmax(0,1fr)] md:gap-10">
        <div className="mx-auto flex w-full max-w-[380px] flex-col items-center">
          <div className="mb-4 grid w-full grid-cols-2 gap-6 px-4">
            <div className="mx-auto h-7 w-24 animate-pulse rounded bg-zinc-900" />
            <div className="mx-auto h-7 w-28 animate-pulse rounded bg-zinc-900" />
          </div>
          <div className="aspect-[3/4] max-h-[min(490px,calc(100dvh-230px))] min-h-[320px] w-full animate-pulse rounded-[24px] border border-zinc-800 bg-[#121016] sm:rounded-[28px]" />
          <div className="mt-4 flex gap-2.5">
            <div className="h-2 w-2 rounded-full bg-zinc-700" />
            <div className="h-2 w-2 rounded-full bg-zinc-800" />
            <div className="h-2 w-2 rounded-full bg-zinc-800" />
          </div>
        </div>

        <div className="hidden flex-col gap-4 md:flex">
          <div className="h-4 w-44 animate-pulse rounded bg-zinc-900" />
          <div className="h-10 w-80 animate-pulse rounded-lg bg-zinc-900" />
          <div className="h-14 w-96 animate-pulse rounded bg-zinc-900" />
          <div className="h-44 w-full animate-pulse rounded-2xl border border-zinc-800 bg-[#121016]" />
        </div>
      </div>

      {/* Mobile Dock Skeleton */}
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-3 gap-4 border-t border-white/10 px-4 pt-2 pb-4 md:hidden">
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
      </div>
    </div>
  );
}

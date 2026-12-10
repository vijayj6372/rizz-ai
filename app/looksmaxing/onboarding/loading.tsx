export default function LooksmaxingOnboardingLoading() {
  return (
    <div className="min-h-dvh w-full bg-[#0A0A0B] px-5 py-8 text-zinc-100">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 pt-2">
        <div className="flex items-center justify-between">
          <div className="h-10 w-20 animate-pulse rounded-full bg-zinc-900" />
          <div className="h-4 w-14 animate-pulse rounded bg-zinc-900" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-1.5 rounded-full bg-zinc-800" />
          <div className="h-1.5 rounded-full bg-zinc-900" />
        </div>
        <div className="h-9 w-56 animate-pulse rounded-lg bg-zinc-900" />
        <div className="space-y-3.5 pt-16">
          <div className="h-14 w-full animate-pulse rounded-full bg-zinc-900" />
          <div className="h-14 w-full animate-pulse rounded-full bg-zinc-900" />
        </div>
      </div>
    </div>
  );
}

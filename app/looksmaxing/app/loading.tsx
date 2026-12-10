export default function LooksmaxingAppLoading() {
  return (
    <div className="flex min-h-dvh w-full flex-col justify-between bg-[#0B090E] px-5 py-6 text-zinc-100">
      <div className="mx-auto flex w-full max-w-[400px] items-center justify-between pt-2">
        <div className="h-5 w-16 animate-pulse rounded-full bg-zinc-900" />
        <div className="h-5 w-20 animate-pulse rounded-full bg-zinc-900" />
      </div>
      <div className="mx-auto my-auto flex w-full max-w-[400px] flex-col items-center py-6">
        <div className="mb-5 grid w-full grid-cols-2 gap-6 px-4">
          <div className="mx-auto h-7 w-24 animate-pulse rounded bg-zinc-900" />
          <div className="mx-auto h-7 w-28 animate-pulse rounded bg-zinc-900" />
        </div>
        <div className="aspect-[3/4.25] w-full animate-pulse rounded-[28px] border border-zinc-800 bg-[#121016]" />
        <div className="mt-5 flex gap-2.5">
          <div className="h-2 w-2 rounded-full bg-zinc-700" />
          <div className="h-2 w-2 rounded-full bg-zinc-800" />
          <div className="h-2 w-2 rounded-full bg-zinc-800" />
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-[400px] grid-cols-3 gap-4 pb-2">
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
        <div className="mx-auto h-10 w-12 animate-pulse rounded bg-zinc-900" />
      </div>
    </div>
  );
}

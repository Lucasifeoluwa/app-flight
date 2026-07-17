/**
 * Trips skeleton (README §11) — mirrors the kanban layout, quiet pulse.
 */
export default function TripsLoading() {
  return (
    <>
      <div className='flex h-14 shrink-0 items-center justify-between border-b border-border px-6'>
        <div className='h-5 w-14 animate-pulse rounded-sm bg-muted' />
        <div className='h-9 w-56 animate-pulse rounded-sm bg-muted' />
      </div>
      <div className='flex-1 overflow-hidden p-6'>
        <div className='flex h-full gap-4'>
          {Array.from({ length: 4 }).map((_, column) => (
            <div
              key={column}
              className='flex h-full w-[280px] shrink-0 flex-col rounded-lg border border-border bg-card p-3'
            >
              <div className='mb-3 h-4 w-28 animate-pulse rounded-sm bg-muted' />
              {Array.from({ length: 2 - (column % 2) }).map((_, card) => (
                <div
                  key={card}
                  className='mb-3 h-28 animate-pulse rounded-lg bg-muted'
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

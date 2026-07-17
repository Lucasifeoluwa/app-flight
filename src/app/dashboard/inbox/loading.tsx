/**
 * Inbox skeleton (README §11) — mirrors the final layout, quiet pulse.
 */
export default function InboxLoading() {
  return (
    <>
      <div className='flex h-14 shrink-0 items-center border-b border-border px-6'>
        <div className='h-5 w-16 animate-pulse rounded-sm bg-muted' />
      </div>
      <div className='flex-1 overflow-hidden p-6'>
        <div className='mb-2 h-4 w-40 animate-pulse rounded-sm bg-muted' />
        <div className='rounded-lg border border-border bg-card'>
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className={
                index > 0
                  ? 'flex items-center gap-3 border-t border-border px-4 py-3'
                  : 'flex items-center gap-3 px-4 py-3'
              }
            >
              <div className='size-8 animate-pulse rounded-sm bg-muted' />
              <div className='flex-1'>
                <div className='mb-1.5 h-4 w-2/3 animate-pulse rounded-sm bg-muted' />
                <div className='h-3 w-1/2 animate-pulse rounded-sm bg-muted' />
              </div>
              <div className='h-8 w-24 animate-pulse rounded-sm bg-muted' />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

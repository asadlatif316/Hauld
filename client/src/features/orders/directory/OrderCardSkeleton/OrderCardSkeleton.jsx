const OrderCardSkeleton = () => {
  return (
    <div className='md:hidden flex flex-col gap-4 p-4 animate-pulse'>
      {[...Array(3)].map((_, index) => (
        <div key={index} className='border border-border bg-primary-foreground rounded-2xl p-5'>
          <div className='border-b border-border pb-4 flex justify-between items-center gap-3'>
            <div className='flex flex-col gap-3 flex-1'>
              <div className='bg-muted h-5 w-3/4 rounded-full'></div>
              <div className='bg-muted h-4 w-full max-w-56 rounded-full'></div>
            </div>
            <div className='bg-muted h-9 w-24 rounded-full shrink-0'></div>
          </div>

          <div className='py-4 border-b border-border flex flex-col gap-4'>
            <div className='flex items-center gap-4'>
              <div className='size-16 bg-muted rounded-full shrink-0'></div>
              <div className='space-y-2 flex-1'>
                <div className='bg-muted h-4 w-3/4 rounded-full'></div>
                <div className='bg-muted h-3 w-full max-w-48 rounded-full'></div>
              </div>
            </div>
            <div className='flex items-center gap-4'>
              <div className='size-16 bg-muted rounded-2xl shrink-0'></div>
              <div className='bg-muted h-4 w-3/4 rounded-full'></div>
            </div>
          </div>

          <div className='pt-4 flex justify-between items-center gap-3'>
            <div className='bg-muted h-10 w-24 rounded-2xl shrink-0'></div>
            <div className='flex gap-2'>
              <div className='bg-muted h-14 w-20 rounded-2xl'></div>
              <div className='bg-muted h-14 w-24 rounded-2xl'></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderCardSkeleton;

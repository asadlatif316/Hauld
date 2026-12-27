import { Button } from '@/components';
import { Trash } from 'lucide-react';

const OrderItemCard = () => {
  return (
    <div className='flex flex-col gap-4 rounded-2xl border border-border bg-card p-4'>
      <div className='flex items-center gap-3'>
        <div className='size-12 shrink-0 rounded-xl bg-muted' />

        <div className='min-w-0 flex-1'>
          <h4 className='truncate font-semibold text-primary'>
            Structured Work Tote
          </h4>
          <p className='text-sm text-muted-foreground'>
            Rs. 10,500 each · 12 in stock
          </p>
        </div>
        <div className='hidden md:flex items-center justify-between gap-8'>
          <div className='flex items-center overflow-hidden rounded-xl border border-border bg-background'>
            <button type='button' className='size-10 text-lg hover:bg-muted'>
              −
            </button>
            <span className='w-10 text-center font-medium'>2</span>
            <button type='button' className='size-10 text-lg hover:bg-muted'>
              +
            </button>
          </div>

          <p className='font-semibold text-primary'>Rs. 21,000</p>
        </div>

        <Button
          className='shrink-0 bg-destructive/10 text-destructive hover:bg-destructive/20'
          icon={<Trash className='h-5 w-5' />}
        />
      </div>

      {/* bottom: quantity and price */}
      <div className='flex items-center justify-between border-t border-border pt-4 md:hidden'>
        <div className='flex items-center overflow-hidden rounded-xl border border-border bg-background'>
          <button type='button' className='size-10 text-lg hover:bg-muted'>
            −
          </button>
          <span className='w-10 text-center font-medium'>2</span>
          <button type='button' className='size-10 text-lg hover:bg-muted'>
            +
          </button>
        </div>

        <p className='font-semibold text-primary'>Rs. 21,000</p>
      </div>
    </div>
  );
};

export default OrderItemCard;

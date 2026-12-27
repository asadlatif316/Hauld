import { FormSectionWrapper } from '@/components';

// features/orders/components/ShippingNotes.jsx
const NOTES_MAX = 500;

const ShippingNotes = ({ shipping, notes, onChange, error }) => {
  return (
    <FormSectionWrapper>
      <div className='w-full'>
        <h4 className='font-semibold text-primary'>Shipping and notes</h4>
        <div className='flex max-w-[260px] flex-col gap-1.5'>
          <label htmlFor='shipping' className='text-sm font-medium'>
            Shipping cost (Rs.)
          </label>
          <input
            id='shipping'
            name='shipping'
            type='number'
            min='0'
            step='1'
            inputMode='numeric'
            value={shipping}
            onChange={(e) => onChange('shipping', e.target.value)}
            className={`h-11 rounded-xl border bg-background px-3.5 text-sm ${
              error ? 'border-red-400' : 'border-border'
            }`}
          />
          {error ? (
            <span className='text-xs text-red-400'>{error}</span>
          ) : (
            <span className='text-xs text-muted-foreground'>
              Leave 0 for free shipping
            </span>
          )}
        </div>
        {/* Internal note */}
        <div className='flex flex-col gap-1.5'>
          <label htmlFor='notes' className='text-sm font-medium'>
            Internal note{' '}
            <span className='font-normal text-muted-foreground'>
              (optional)
            </span>
          </label>
          <textarea
            id='notes'
            name='notes'
            rows={3}
            maxLength={NOTES_MAX}
            value={notes}
            onChange={(e) => onChange('notes', e.target.value)}
            placeholder='For example: customer called, pay on delivery'
            className='w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-sm'
          />
          <span className='self-end text-xs text-muted-foreground'>
            {notes?.length}/{NOTES_MAX}
          </span>
        </div>
      </div>
    </FormSectionWrapper>
  );
};

export default ShippingNotes;

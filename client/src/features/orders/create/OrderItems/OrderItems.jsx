import { Button, FormSectionWrapper } from '@/components';
import SingleItem from '@/features/orders/create/OrderItem/OrderItem';

const OrderItems = () => {
  return (
    <FormSectionWrapper>
      <div className='w-full flex flex-col gap-4'>
        <div className='flex justify-between item'>
          <h4 className='font-semibold text-primary'>Items</h4>
          <p className='text-sm text-muted-foreground'>
            At least one item is required
          </p>
        </div>
        <div className='flex items-center justify-between'>
          <p>Search component</p>
          <Button label='Add product'/>
        </div>
        <div>
          <SingleItem />
        </div>
      </div>
    </FormSectionWrapper>
  );
};

export default OrderItems;

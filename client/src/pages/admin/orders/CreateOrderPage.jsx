import {
  CustomerDetails,
  OrderItems,
  ShippingNotes,
  OrderReviewCard,
} from '@/features/orders';

const CreateOrderPage = () => {
  return (
    <div className='flex flex-col md:flex-row gap-4'>
      <div className='md:w-3/4 flex flex-col gap-4'>
        <CustomerDetails />
        <OrderItems />
        <ShippingNotes />
      </div>
      <OrderReviewCard />
    </div>
  );
};

export default CreateOrderPage;

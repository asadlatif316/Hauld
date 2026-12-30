import { PageContainer } from '@/components';
import {
  CustomerDetails,
  OrderItems,
  ShippingNotes,
  OrderReviewCard,
} from '@/features/orders';

const CreateOrderPage = () => {
  return (
    <PageContainer>
      <div className='md:w-3/4 flex flex-col gap-4'>
        <CustomerDetails />
        <OrderItems />
        <ShippingNotes />
      </div>
      <OrderReviewCard />
    </PageContainer>
  );
};

export default CreateOrderPage;

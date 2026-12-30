import { PageContainer, Section } from '@/components';
import {
  CustomerDetails,
  OrderItems,
  ShippingNotes,
  OrderReviewCard,
} from '@/features/orders';

const CreateOrderPage = () => {
  return (
    <PageContainer>
      <Section className='md:w-3/4'>
        <CustomerDetails />
        <OrderItems />
        <ShippingNotes />
      </Section>
      <OrderReviewCard />
    </PageContainer>
  );
};

export default CreateOrderPage;

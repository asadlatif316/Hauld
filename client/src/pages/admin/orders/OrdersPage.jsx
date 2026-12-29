import { Pagination } from '@/components';
import { OrdersView } from '@/features/orders';
import { useOrderStore } from '@/store';
import { useEffect } from 'react';
const OrdersPage = () => {
  const fetchOrders = useOrderStore((s) => s.fetchOrders);
  const pagination = useOrderStore((s) => s.pagination);
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);
  return (
    <div>
      <OrdersView />
      <Pagination
        currentPage={pagination.pageNumber}
        numberOfPages={pagination.numberOfPages}
        onPageChange={fetchOrders}
      />
    </div>
  );
};

export default OrdersPage;

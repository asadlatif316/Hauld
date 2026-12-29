import { Table, TableBody, TableHeader } from '@/components';
import { orderColumns } from '@/features/orders/constants/orderColumns';
import { useOrderStore } from '@/store';
import OrderRow from '@/features/orders/directory/OrderRow/OrderRow';
const OrderTable = () => {
  const orders = useOrderStore((s) => s.orders);
  return (
    <Table>
      <TableHeader columns={orderColumns} />
      <TableBody>
        {orders.map((order) => (
          <OrderRow key={order._id} order={order} />
        ))}
      </TableBody>
    </Table>
  );
};

export default OrderTable;

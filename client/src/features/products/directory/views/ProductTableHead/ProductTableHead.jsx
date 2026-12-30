import { TableHeader } from '@/components';
import { productColumns } from '@/features/products/constants';

const ProductTableHead = () => <TableHeader columns={productColumns} />;

export default ProductTableHead;

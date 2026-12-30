import { productColumns } from '@/features/products/constants';
import ProductCards from '@/features/products/directory/views/ProductCardsList/ProductCardsList';
import ProductList from '@/features/products/directory/views/ProductList/ProductList';
import ProductGrid from '@/features/products/directory/views/ProductGrid/ProductGrid';
import { useProductStore } from '@/store';
import { LuPackageX } from 'react-icons/lu';

import {
  GridSkeleton,
  CardSkeleton,
  ListSkeleton,
  EmptyState,
  Button,
} from '@/components';
import { useUIStore } from '@/store';

const ProductTable = () => {
  const { products, isProductLoading } = useProductStore();
  const { view } = useUIStore()
  const isInitialLoading = isProductLoading && products.length === 0;
  if (isInitialLoading) {
    return (
      <div className='w-full'>
        <div className='hidden md:block'>
          {view === 'list' ? <ListSkeleton columns={productColumns} /> : <GridSkeleton />}
        </div>
        <div className='md:hidden'>
          <CardSkeleton />
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<LuPackageX/>}
        title='No products yet'
        description='Add your first product to start building your catalog.'
        action={<Button label='Add product' />}
      />
    );
  }

  return (
    <div className='w-full'>
      <div className='hidden md:block'>
        {view === 'list' ? <ProductList /> : <ProductGrid />}
      </div>
      <div className='md:hidden'>
        <ProductCards />
      </div>
    </div>
  );
};

export default ProductTable;

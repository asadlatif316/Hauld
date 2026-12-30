import ProductFilters from '@/features/products/directory/toolbar/ProductFilters/ProductFilters';
import Toolbar from '@/features/products/directory/toolbar/ProductToolbarActions/ProductToolbarActions';

const ProductToolbar = () => {
  return (
    <div className='flex flex-col gap-2 p-6'>
      <Toolbar />
      <ProductFilters />
    </div>
  );
};

export default ProductToolbar;

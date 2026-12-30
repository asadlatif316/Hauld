import { Pagination, PageContainer, Section } from '@/components';
import { ProductToolbar, ProductTable } from '@/features/products';
import { useProductStore } from '@/store';
import { useEffect } from 'react';

const ProductsPage = () => {
  const filters = useProductStore((s) => s.filters);
  const resetFilters = useProductStore((s) => s.resetFilters);
  const fetchProducts = useProductStore((s) => s.fetchProducts);
  const pagination = useProductStore((s) => s.pagination);
  const setFilter = useProductStore((s) => s.setFilter);
useEffect(() => {
  fetchProducts();
}, [fetchProducts, filters]);

// effect 2: reset only when leaving the page
useEffect(() => {
  return () => resetFilters();
}, [resetFilters]);

  return (
    <PageContainer size='full'>
      <ProductToolbar />
      <Section>
        <h3 className='text-xl text-muted-foreground capitalize'>{pagination.totalProducts} product{ pagination.totalProducts > 1 && 's'} found</h3>
        <ProductTable />
        <Pagination
          currentPage={pagination.currentPage}
          numberOfPages={pagination.numberOfPages}
          onPageChange={(page) => setFilter('page', page)}
        />
      </Section>
    </PageContainer>
  );
};

export default ProductsPage;

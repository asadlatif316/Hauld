
import { useProductStore } from '@/store';
import ProductCard from '@/features/products/directory/views/ProductCard/ProductCard';

const ProductCardsList = () => {
  const { products } = useProductStore();
  return (
    <div className='flex flex-col gap-4'>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductCardsList;

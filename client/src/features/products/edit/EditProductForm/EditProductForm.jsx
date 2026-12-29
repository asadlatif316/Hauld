import {
  BasicsSection,
  CategorySection,
  ImageSection,
  PriceStockSection,
  VisibilitySection,
} from '@/features/products/shared/form';

const EditProductForm = () => {
  return (
    <form className='flex flex-col gap-4 pb-3'>
      <BasicsSection enableEdit={true} />
      <ImageSection />
      <CategorySection />
      <PriceStockSection />
      <VisibilitySection />
    </form>
  );
};

export default EditProductForm;

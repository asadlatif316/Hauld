import { Section } from '@/components';
import { useProductStore } from '@/store';
import FormHeader from '@/features/products/shared/form/ProductFormHeader/ProductFormHeader';
import { useNavigate } from 'react-router-dom';
import {
  BasicsSection,
  CategorySection,
  ImageSection,
  PriceStockSection,
  VisibilitySection,
} from '@/features/products/shared/form';
import FormActions from '../FormActions/FormActions';
import ProductPreview from '@/features/products/shared/preview/ProductPreview/ProductPreview';
import ReadyToPublish from '@/features/products/shared/preview/ReadyToPublish/ReadyToPublish';

const CreateProductForm = () => {
  const navigate = useNavigate();
  const addProduct = useProductStore((s) => s.addProduct);
  const reset = useProductStore((s) => s.reset);
  const toBool = (value) => value === 'on' || value === 'true';
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set('image', useProductStore.getState().image);
    formData.delete('lowStockThreshold');
    formData.set('isActive', toBool(formData.get('isActive')));
    formData.set('isFeatured', toBool(formData.get('isFeatured')));
    console.log(Object.fromEntries(formData));
    
    const product = await addProduct(Object.fromEntries(formData));
    if (product) {
      reset();
      navigate('/dashboard/products');
    }
  };
  return (
    <div className='p-6 flex flex-col gap-4'>
      <FormHeader text='New Product' />
      <div className='flex gap-4'>
        <div className='w-full flex flex-col gap-4'>
          <form
            id='product-form'
            onSubmit={handleSubmit}
            className='flex flex-col gap-4'
          >
            <BasicsSection />
            <ImageSection />
            <CategorySection />
            <PriceStockSection />
            <VisibilitySection />
            <Section className='lg:hidden'>
              <ProductPreview />
              <ReadyToPublish />
            </Section>
            <FormActions />
          </form>
        </div>
        <Section className='hidden lg:flex w-2/5'>
          <ProductPreview />
          <ReadyToPublish />
        </Section>
      </div>
    </div>
  );
};

export default CreateProductForm;

import { EditProductForm, ProductFormHeader, ProductPreview, ReadyToPublish } from '@/features/products';
import { useParams } from 'react-router-dom';
import { useProductStore } from '@/store';
import { useEffect } from 'react';
import { PageContainer, Section } from '@/components';
const EditProductPage = () => {
  const { id } = useParams();
  const getSingleProduct = useProductStore((s) => s.getSingleProduct);
  const singleProduct = useProductStore((s) => s.singleProduct);
  const setMode = useProductStore((s) => s.setMode);
  const setIsEditing = useProductStore((s) => s.setIsEditing);
  const isProductLoading = useProductStore((s) => s.isProductLoading);
  const handleCancelEdit = useProductStore((s) => s.handleCancelEdit);
  useEffect(() => {
    setMode('edit');
    getSingleProduct(id);
    return () => {
      setIsEditing(false);
      handleCancelEdit();
    };
  }, [id, getSingleProduct, handleCancelEdit, setIsEditing, setMode]);
  if (isProductLoading || !singleProduct) return <p>loading</p>;
  return (
    <PageContainer>
      <ProductFormHeader text='Edit Product' mode='edit' />
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
        <div className='col-span-2'>
          <EditProductForm />
          <Section className='lg:hidden'>
            <ProductPreview />
            <ReadyToPublish />
          </Section>
        </div>
        <Section className='hidden lg:flex w-full'>
          <ProductPreview />
          <ReadyToPublish />
        </Section>
      </div>
    </PageContainer>
  );
};

export default EditProductPage;

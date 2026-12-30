import { useEffect } from 'react';
import { CreateProductForm } from '@/features/products';
import { useProductStore } from '@/store';
import { PageContainer } from '@/components';

const CreateProductPage = () => {
  const setMode = useProductStore((s) => s.setMode);
  const reset = useProductStore((s) => s.reset);
  useEffect(() => {
    setMode('create');
    reset();
  }, [setMode, reset]);

  return (
    <PageContainer>
      <CreateProductForm />
    </PageContainer>
  );
};

export default CreateProductPage;

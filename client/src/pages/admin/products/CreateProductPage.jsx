import { useEffect } from 'react';
import { CreateProductForm } from '@/features/products';
import { useProductStore } from '@/store';

const CreateProductPage = () => {
  const setMode = useProductStore((s) => s.setMode);
  const reset = useProductStore((s) => s.reset);
  useEffect(() => {
    setMode('create');
    reset();
  }, [setMode, reset]);

  return (
    <div>
      <CreateProductForm />
    </div>
  );
};

export default CreateProductPage;

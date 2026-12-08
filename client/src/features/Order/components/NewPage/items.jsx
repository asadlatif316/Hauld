import { Button, FormSectionWrapper } from '@/components';
import SingleItem from './singleItem';

const Items = () => {
  return (
    <FormSectionWrapper>
      <div className='w-full flex flex-col gap-4'>
        <div className='flex justify-between item'>
          <h3>Items</h3>
          <p>At least one item is required</p>
        </div>
        <div className='flex items-center justify-between'>
          <p>Search component</p>
          <Button label='Add product' />
        </div>
        <div>
          <SingleItem />
        </div>
      </div>
    </FormSectionWrapper>
  );
};

export default Items;

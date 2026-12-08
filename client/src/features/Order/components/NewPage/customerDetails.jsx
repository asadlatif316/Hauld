import { FormInput, FormSectionWrapper } from '@/components';

const CustomerSection = () => {
  return (
    <FormSectionWrapper>
      <div className='w-full'>
          <h3 className='text-xl font-semibold text-primary mb-4'>Customer</h3>

        <form className='space-y-4'>
          <div className='flex flex-col gap-4 md:flex-row'>
            <FormInput label='Full name *' />
            <FormInput label='Email *' type='email' />
          </div>

          <div className='md:w-1/2 md:pr-2'>
            <FormInput
              label='Phone (optional)'
              type='tel'
              placeholder='03XX XXXXXXX'
            />
          </div>

          <FormInput
            label='Street address *'
            placeholder='House, street, area'
          />

          <div className='flex flex-col gap-4 md:flex-row'>
            <FormInput label='City *' />
            <FormInput label='Country' />
          </div>
        </form>
      </div>
    </FormSectionWrapper>
  );
};

export default CustomerSection;

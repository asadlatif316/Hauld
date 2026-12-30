import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
const pageContainerVariants = cva(
  'w-full min-w-0 mx-auto p-4 md:p-6 flex flex-col gap-6',
  {
    variants: {
      size: {
        narrow: 'max-w-3xl',
        default: 'max-w-5xl',
        wide: 'max-w-7xl',
        full: 'max-w-none',
      },
    },
    defaultVariants: {
      size: 'wide',
    },
  },
);

const PageContainer = ({ size, className, children, ...props }) => {
  return (
    <section
      className={cn(pageContainerVariants({ size }), className)}
      {...props}
    >
      {children}
    </section>
  );
};

export default PageContainer;

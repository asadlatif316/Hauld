import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const sectionVariants = cva('flex min-w-0 flex-col', {
  variants: {
    spacing: {
      compact: 'gap-2',
      default: 'gap-4',
      relaxed: 'gap-6',
    },
  },
  defaultVariants: {
    spacing: 'default',
  },
});

const Section = ({ children, spacing, className, ...props }) => {
  return (
    <section className={cn(sectionVariants({ spacing }), className)} {...props}>
      {children}
    </section>
  );
};

export default Section;

import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';

const cardVariants = cva({
  variants: {
    padding: {},
    variant: {},
  },
  defaultVariants: {},
});

const Card = ({ padding, variant, className, children, ...props }) => {
  return (
    <div
      className={cn(cardVariants({ padding, variant }), className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

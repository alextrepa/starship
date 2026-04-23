import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full border border-transparent font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-primary px-5 py-3 text-primary-foreground shadow-bubble hover:-translate-y-0.5 hover:bg-cyan-500',
        secondary:
          'bg-secondary px-5 py-3 text-secondary-foreground hover:-translate-y-0.5 hover:bg-amber-300',
        ghost: 'bg-transparent px-3 py-2 text-foreground hover:bg-white/60',
        outline:
          'border-border bg-white/70 px-5 py-3 text-foreground hover:-translate-y-0.5 hover:bg-white',
      },
      size: {
        default: 'h-11 text-sm',
        sm: 'h-9 text-sm',
        lg: 'h-12 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)
Button.displayName = 'Button'

export { Button }

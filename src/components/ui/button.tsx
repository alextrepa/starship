import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center font-display font-medium uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        default:
          'rounded-xl border border-neon-cyan/30 bg-neon-cyan/10 px-6 py-3 text-neon-cyan shadow-neon-cyan hover:bg-neon-cyan/20 hover:border-neon-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,204,0.25)]',
        secondary:
          'rounded-xl border border-neon-purple/30 bg-neon-purple/10 px-6 py-3 text-neon-purple hover:bg-neon-purple/20 hover:border-neon-purple/50',
        ghost: 'rounded-lg bg-transparent px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-white/5',
        outline:
          'rounded-xl border border-white/10 bg-transparent px-6 py-3 text-foreground hover:bg-white/5 hover:border-white/20',
      },
      size: {
        default: 'h-11 text-xs',
        sm: 'h-9 text-xs',
        lg: 'h-12 text-sm',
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

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
 "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
 {
 variants: {
 variant: {
 default: "bg-[#0D7A6F] text-white shadow-teal hover:bg-[#0A6159] hover:shadow-teal-hover hover:-translate-y-[1px]",
 destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-warm",
 outline: "border border-[#DDD9D2] bg-transparent text-[#1A1A18] hover:border-[#0D7A6F] hover:text-[#0D7A6F] hover:bg-[rgba(13,122,111,0.04)]",
 secondary: "bg-[#F4F1EC] text-[#1A1A18] border border-[#DDD9D2] shadow-warm hover:bg-[#EDE9E3]",
 ghost: "hover:bg-[rgba(13,122,111,0.04)] hover:text-[#0D7A6F] text-[#6B6860]",
 link: "text-[#0D7A6F] underline-offset-4 hover:underline shadow-none",
 },
 size: {
 default: "h-10 px-5 py-2",
 sm: "h-9 px-4",
 lg: "h-12 px-8 text-base",
 icon: "h-10 w-10",
 },
 },
 defaultVariants: {
 variant: "default",
 size: "default",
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
 const Comp = asChild ? Slot : "button"
 return (
 <Comp
 className={cn(buttonVariants({ variant, size, className }))}
 ref={ref}
 {...props}
 />
 )
 },
)
Button.displayName = "Button"

export { Button, buttonVariants }

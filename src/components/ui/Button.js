import { cn } from "@/lib/utils";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-edu-primary focus:ring-offset-2 active:scale-[0.98]";

  const variants = {
    primary: "bg-edu-primary text-edu-dark hover:bg-yellow-400 shadow-md hover:shadow-lg",
    secondary: "bg-white text-edu-dark border border-edu-gray hover:bg-slate-50",
    outline: "border-2 border-edu-primary text-edu-primary hover:bg-edu-primary/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
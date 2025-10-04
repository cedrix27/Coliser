import { cn } from "@/lib/utils";

interface ContainerProps {
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
}

export function Container({
  className,
  as: Component = "div",
  children,
}: ContainerProps) {
  return (
    <Component className={cn("mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10", className)}>
      {children}
    </Component>
  );
}

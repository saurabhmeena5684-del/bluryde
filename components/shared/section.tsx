import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  readonly as?: ElementType;
  readonly children: ReactNode;
}

export function Section({
  as: Component = "section",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component className={cn("py-10 sm:py-12 lg:py-16", className)} {...props}>
      {children}
    </Component>
  );
}

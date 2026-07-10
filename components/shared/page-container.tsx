import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PageContainerProps extends ComponentPropsWithoutRef<"div"> {
  readonly children: ReactNode;
}

export function PageContainer({ className, children, ...props }: PageContainerProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col bg-[radial-gradient(circle_at_top_left,_rgba(74,144,226,0.16),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#f3f8ff_100%)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

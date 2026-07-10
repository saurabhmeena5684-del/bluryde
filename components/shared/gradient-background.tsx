import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface GradientBackgroundProps extends ComponentPropsWithoutRef<"div"> {
  readonly children: ReactNode;
}

export function GradientBackground({ className, children, ...props }: GradientBackgroundProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(74,144,226,0.16),_transparent_28%),linear-gradient(135deg,_#f8fbff_0%,_#f4f9ff_100%)]",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,_rgba(255,255,255,0.45),_transparent_40%,_rgba(255,255,255,0.25))]" />
      {children}
    </div>
  );
}

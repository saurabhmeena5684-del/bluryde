import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/shared/page-container";

interface SiteShellProps {
  readonly children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <PageContainer id="top">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </PageContainer>
  );
}

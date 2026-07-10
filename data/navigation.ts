// Centralized primary navigation items for BluRyde.

import type { NavigationItem } from "@/types/content";

export const navigation: readonly NavigationItem[] = [
  { label: "Services", href: "#services" },
  { label: "Routes", href: "#routes" },
  { label: "Fleet", href: "#fleet" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact", isExternal: false },
];

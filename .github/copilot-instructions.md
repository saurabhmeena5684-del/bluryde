# GitHub Copilot Instructions for BluRyde

## Project Overview
- BluRyde is a premium, SEO-focused taxi booking website built with Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, Lucide React, Framer Motion, React Hook Form, and Zod.
- Version 1 is a marketing website. Bookings are handled through WhatsApp.
- Do not introduce backend logic, authentication, or payments.
- Keep the architecture scalable for future upgrades.

## Coding Workflow
- Review existing files before creating new ones.
- Reuse utilities, shared components, and centralized data instead of duplicating logic.
- Prefer minimal, focused edits that align with the current architecture.
- Explain the implementation plan briefly before making non-trivial changes.
- Stop after completing the requested task and wait for confirmation.

## Feature Development Workflow
- Start from the existing structure and extend it in-place where possible.
- Keep changes scoped to the requested feature.
- Use centralized content and types instead of hardcoded text.
- Avoid introducing unnecessary files or package changes.

## Component Creation Rules
- Create reusable components when a pattern repeats.
- Keep components small and focused.
- Use Server Components by default.
- Use Client Components only when interactivity is required.
- Keep components under 200 lines when practical.

## Reusable Component Policy
- Prefer shared UI primitives over one-off implementations.
- Do not duplicate layout, spacing, section, or button patterns.
- Reuse existing helpers and styling patterns before adding new ones.

## SEO Requirements
- Every page should include metadata.
- Use canonical URLs, OpenGraph tags, Twitter cards, and structured data where appropriate.
- Keep content semantic and search-friendly.
- Optimize images and page performance.

## Accessibility Requirements
- Support keyboard navigation.
- Provide meaningful ARIA labels.
- Maintain sufficient color contrast.
- Preserve visible focus states.

## Performance Requirements
- Optimize images and avoid unnecessary re-renders.
- Use lazy loading and code splitting where appropriate.
- Favor lightweight, composable components.

## Import Rules
- Use clean, path-based imports with the existing alias setup.
- Keep imports organized and avoid circular dependencies.
- Prefer importing from shared modules over duplicating local logic.

## File Naming Rules
- Use descriptive, consistent names.
- Follow the existing folder conventions for components, data, lib, types, and public assets.
- Keep filenames aligned with their responsibility.

## Folder Rules
- Reuse existing folders whenever possible.
- Add new folders only when they clearly improve organization.
- Explain the purpose of new folders when creating them.

## TypeScript Rules
- Use strict TypeScript.
- Avoid the any type.
- Define reusable interfaces and types in centralized files.
- Keep props and data structures explicit.

## Tailwind Rules
- Use utility-first Tailwind classes.
- Keep spacing, typography, and shadows consistent.
- Avoid duplicate style patterns where shared styles already exist.

## shadcn/ui Usage Rules
- Prefer shadcn/ui primitives for shared UI patterns.
- Do not rebuild basic UI primitives manually when a shadcn pattern already fits.
- Keep shadcn usage consistent with the project setup.

## Next.js App Router Rules
- Use the App Router structure.
- Prefer server components and metadata helpers.
- Use next/image and next/font where appropriate.
- Keep route-level logic modular and maintainable.

## Data Layer Usage
- Keep brand, content, navigation, and contact information in centralized data files.
- Do not hardcode repeated content inside components.
- Use the centralized types for all content-driven data.

## Metadata Rules
- Prefer shared metadata helpers and site configuration.
- Keep metadata consistent across pages and sections.
- Use production-friendly titles, descriptions, and canonical links.

## WhatsApp Booking Workflow
- Keep the booking flow simple and marketing-oriented.
- Route users to WhatsApp for booking confirmation.
- Preserve travel details in a structured, shareable format when possible.

## Future Scalability Guidance
- Favor modular architecture that can support future sections, content changes, and additional routes without rework.
- Keep data and UI boundaries clean so the project can evolve safely.

# BluRyde AI Agent Instructions

## Project

Project Name: BluRyde
Framework: Next.js 16
Language: TypeScript
Styling: Tailwind CSS v4
UI: shadcn/ui
Icons: Lucide React
Animation: Framer Motion
Forms: React Hook Form
Validation: Zod
Deployment: Cloudflare Pages

## Project Goal

Build a premium SEO-focused taxi booking website for BluRyde.

Version 1 is a marketing website only.
Bookings happen through WhatsApp.
No backend.
No authentication.
No payment gateway.
Future upgrades should be possible without changing the architecture.

## General Rules

- Never rewrite existing working code.
- Never duplicate components.
- Always reuse existing utilities.
- Always check existing files before creating new ones.
- Keep code modular.
- Keep code production-ready.
- Never create unnecessary files.
- Never install packages unless required.
- Never modify package.json unless required.
- Never hardcode repeated content.
- Always use centralized data files.
- Always use centralized TypeScript types.

## Folder Rules

- Explain the purpose of every new folder.
- Reuse folders whenever possible.
- Keep imports clean.
- Avoid circular dependencies.

## React Rules

- Use Server Components by default.
- Use Client Components only when required.
- Keep components under 200 lines whenever possible.
- Extract reusable logic.

## Next.js Rules

- Use App Router.
- Use the Metadata API.
- Use next/image.
- Use next/font.
- Use dynamic imports when useful.
- Optimize performance.

## SEO Rules

- Every page must include metadata.
- Use canonical URLs.
- Use OpenGraph.
- Use Twitter Cards.
- Use JSON-LD Schema.
- Optimize images.
- Optimize Core Web Vitals.

## Tailwind Rules

- Use utility classes.
- Avoid duplicate styles.
- Create reusable patterns.
- Keep spacing consistent.

## Accessibility

- Support keyboard navigation.
- Add ARIA labels where needed.
- Maintain strong color contrast.
- Preserve visible focus states.

## Animation

- Keep animations subtle.
- Never over animate.

## Performance

- Use lazy loading when helpful.
- Optimize images.
- Use code splitting where appropriate.
- Prefer reusable components.

## Coding Style

- Use strict TypeScript.
- Use meaningful variable names.
- Use meaningful component names.
- Avoid the any type.
- Add proper comments.

## When Generating Code

- Always explain the implementation plan first.
- Only modify files related to the requested feature.
- Never continue automatically after completing a task.
- Always stop and wait for confirmation.


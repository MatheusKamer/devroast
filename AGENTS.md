# Project: devroast

A brutally honest code review app built during NLW from Rocketseat.

## Stack
- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Radix UI (for accessible components)
- Shiki (syntax highlighting)

## Patterns

### UI Components (`src/components/ui/`)
- Use `tailwind-variants` for variant management
- Named exports only (no default exports)
- Extend native HTML props (e.g., `ButtonHTMLAttributes`)
- Use `forwardRef` for ref forwarding
- Pass `className` directly to `tv()` - no `cn()` needed
- Document new components in `src/components/ui/agents.md`

### Layout
- Navbar in `layout.tsx` (full width)
- Content wrapped in `max-w-5xl mx-auto px-5`

### Pages
- Server Components by default
- Client Components only when needed (useState, onClick, etc.)

### Colors
- Background: `#0A0A0A`
- Surface: `#18181b`
- Border: `#27272a`
- Green accent: green-500
- Text primary: white
- Text secondary: gray-400
- Text tertiary: gray-500

### Fonts
- JetBrains Mono (headings, code)
- IBM Plex Mono (body text)

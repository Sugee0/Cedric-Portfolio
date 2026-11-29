# Portfolio V2 design system

## Direction
Print-inspired portfolio with a full-width cobalt introduction, lemon highlights, a monochrome portrait, and warm paper project surfaces. Use actual project screenshots and avoid fabricated achievements.

## Tokens
Use Tailwind utilities backed by globals.css: background, surface, foreground, muted, accent and border. Border is decorative; interactive outlines must use accent or another sufficiently contrasting color. Use dark text on the lemon hero button and a white focus ring against cobalt. System sans and monospace fonts avoid a network dependency.

## Layout
Mobile-first, single column by default; two columns at md for project cards. Use max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 for content. Section spacing py-10 sm:py-14 lg:py-20. Use editorial square cards with offset shadows, consistent gap-4 or gap-6, fluid hero and section typography. Navigation stays sticky, compacts after 32px of scroll, and uses a mobile disclosure below 640px; hero switches to two columns at md. Portrait is capped at 11rem by default, 15rem from 640px and 19rem from 768px. Mobile navigation uses a 44px hamburger button and three accessible links; hero actions stack below 400px. Contact links stack on phones and wrap long addresses. Project screenshots use a shared 16:10 frame with contain fitting. Use readable body copy and short line lengths.

## Wireframe
1. Navigation: name, Work, About, Contact.
2. Hero: name, concise student/developer introduction, work and contact links, existing portrait if suitable.
3. Selected work: Library Management System and data analytics project, source links and real screenshots.
4. Tech stack: categories without percentages.
5. About: education and artistic interests.
6. Academic work: compact links to preserved assignments.
7. Contact and footer: verified GitHub and email links; no fake social links.

Résumé download is deferred to future development by user decision; do not add a link until an actual résumé is supplied. No fabricated availability claims.

## Interaction and accessibility
Native links and buttons, visible focus, semantic landmarks, descriptive image alt text, minimum 44px touch targets, no hover-only information. Respect reduced-motion preference. Check at 320px, 768px and 1440px. Avoid decorative animation until a need exists.

## Scope
The homepage implements the sections above in src/app/page.tsx. Project screenshots live in public/. The contact links open an email draft or the GitHub profile.

## Responsive acceptance
Check 320, 375, 390, 640, 768, 1024 and 1440px for horizontal overflow, natural text wrapping, uncropped screenshots, visible keyboard focus and usable touch targets. Browser verification is required before claiming a visual pass.

## Navigation behavior
Desktop links remain visible; mobile menu closes on selection, Escape, outside pointer press or desktop resize. The current section uses aria-current=location. Sticky header clearance uses scroll-padding. Keyboard focus moves to the destination heading on navigation and returns to the toggle on Escape. No menu-role or focus trap is needed for ordinary disclosure navigation.

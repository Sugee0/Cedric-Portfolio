# Portfolio V2 design system

## Direction
Print-inspired portfolio with a full-width cobalt introduction, lemon highlights, a monochrome portrait, and warm paper project surfaces. Use actual project screenshots and avoid fabricated achievements.

## Tokens
Use Tailwind utilities backed by globals.css: background, surface, foreground, muted, accent and border. Border is decorative; interactive outlines must use accent or another sufficiently contrasting color. Use dark text on the lemon hero button and a white focus ring against cobalt. System sans and monospace fonts avoid a network dependency.

## Layout
Mobile-first, single column by default; two columns at md for project cards. Use max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 for content. Section spacing py-16 md:py-24. Use rounded-xl for cards, rounded-lg for buttons, consistent gap-4 or gap-6. Headings text-4xl md:text-6xl for hero, text-2xl md:text-3xl for sections. Use readable body copy and short line lengths.

## Wireframe
1. Navigation: name, Work, About, Contact.
2. Hero: name, concise student/developer introduction, work and contact links, existing portrait if suitable.
3. Selected work: Library Management System and data analytics project, source links and real screenshots.
4. Tech stack: categories without percentages.
5. About: education and artistic interests.
6. Academic work: compact links to preserved assignments.
7. Contact and footer: verified GitHub and email links; no fake social links.

Do not add a resume link until an actual resume is supplied. No fabricated availability claims.

## Interaction and accessibility
Native links and buttons, visible focus, semantic landmarks, descriptive image alt text, minimum 44px touch targets, no hover-only information. Respect reduced-motion preference. Check at 320px, 768px and 1440px. Avoid decorative animation until a need exists.

## Scope
The homepage implements the sections above in src/app/page.tsx. Project screenshots live in public/. The contact links open an email draft or the GitHub profile.

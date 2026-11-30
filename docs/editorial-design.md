# Creative Editorial — Phase 6

Approved direction: paper, cobalt, lime, large serif headlines, compact portrait, numbered sections and full-width project features. System Georgia/Arial fallback used initially to avoid font fetch/build dependencies; Instrument Serif + Inter remains a possible approved visual refinement.

Component map: page → hero, navigation, project cards, skills, about, academic work, résumé, contact. Shared globals.css owns design tokens and motion. Existing content, screenshots, PDF, contact logic and security configuration remain unchanged.

Motion: finite CSS entrance, hover-only transforms, optional CSS view-timeline enhancement, reduced-motion disables animations. Static editorial strip avoids continuous motion. No new dependencies.

Release gate: all 21 browser scenarios (three downloads each), reduced-motion assertion, content tests, Lighthouse and preview review before merge. Manual visual inspection and normal-motion verification still required.

QA extension: each of the 21 browser/viewport scenarios also checks normal-motion hero animation configuration and completion, runtime reduced-motion preference switching, layout overflow in both motion modes and the compact portrait bound below 640px. These automated checks do not replace visual inspection of scroll effects or physical-device testing.

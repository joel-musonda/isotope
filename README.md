# isotope
Software that autonomously maintains other softwares
# Isotope — Landing Page Specification

## 1. Project overview

Build a minimal, monochrome landing page for **Isotope**, an independent software engineering project.

Isotope is an AI-powered software maintenance platform currently under development. Its long-term goal is to monitor software applications, investigate failures, reproduce bugs and propose fixes that can be verified through testing.

The website should introduce the idea, communicate the project's philosophy and make it clear that development is ongoing.

This is a project landing page, not a product dashboard or a marketing website for an established company.

### Primary objective

A visitor should understand three things within a few seconds:

1. What Isotope is.
2. What problem it is trying to address.
3. That it is still being built.

## 2. Design direction

### Visual identity

The entire website must use a strictly monochromatic colour palette.

- Primary background: white (`#FFFFFF`).
- Primary text: black (`#000000`).
- Secondary text: neutral grey (`#666666`).
- Borders and dividers: light grey (`#E5E5E5`).
- Dark background sections, if necessary: black with white text.

Do not introduce:
- Blue, green, purple or any other accent colours.
- Gradients.
- Colourful illustrations.
- Decorative gradients or glowing effects.
- Glassmorphism.
- Excessive shadows.
- Unnecessary animations.

The design should feel restrained, editorial and technical.

### Typography

Use a clean sans-serif typeface.

Preferred options:
- Inter
- Geist
- Helvetica Neue
- Arial as a fallback.

Typography should establish a clear hierarchy:

- Large, prominent project name.
- Strong but restrained hero heading.
- Comfortable body text.
- Small uppercase labels for section identifiers and metadata.

Use generous whitespace. Avoid unnecessarily large amounts of text or oversized decorative typography.

### General aesthetic

Take inspiration from minimalist editorial websites and well-designed independent software project pages.

The website should feel like a carefully documented engineering project rather than a startup attempting to sell an unfinished product.

## 3. Page structure

Build a single-page website with the following sections.

### A. Navigation

A simple navigation bar at the top.

Left:
- ISOTOPE wordmark.

Right:
- About
- Manifesto
- Progress

Navigation links should scroll to their corresponding sections.

Keep the navigation minimal. It may be sticky, but should not occupy excessive vertical space.

### B. Hero section

This is the most important section.

Display:

**ISOTOPE**

*SOFTWARE MAINTENANCE, RETHOUGHT.*

Main heading:

"Software breaks. Understanding why shouldn't be so difficult."

Supporting paragraph:

"Isotope is an experiment in building software that can help maintain itself. An AI-powered system designed to monitor applications, investigate failures, reproduce bugs and propose verified fixes."

Status indicator:

"IN DEVELOPMENT"

Include a subtle text link or scroll indicator directing visitors to learn more.

Do not include:
- A signup form.
- A waitlist.
- Pricing.
- Fake product screenshots.
- Unimplemented feature buttons.
- Claims that the platform is already operational.

### C. About section

Section label: `01 / THE IDEA`

Heading:

"Beyond generating code."

Body:

"I want to move beyond AI that simply writes code.

I want to explore systems that can understand existing software, interact with it, investigate problems and establish whether their proposed solutions actually work.

Not just generating a fix. Understanding the problem behind it."

This section should explain the motivation behind Isotope without becoming a lengthy company description.

### D. Manifesto section

Section label: `02 / PRINCIPLES`

Heading:

"What I believe software maintenance should look like."

Display the following five principles in a clean vertical layout. Each principle should have a heading and a short explanation.

**01 — Evidence over assumptions**

An explanation isn't a diagnosis. Every proposed fix should be grounded in evidence.

**02 — Verification over confidence**

A change isn't a solution just because an AI says it is. It needs to be tested.

**03 — Transparency over magic**

Developers should be able to see what happened, what changed and why.

**04 — Assistance over blind autonomy**

Software should remain under the control of the people who build it. Important changes deserve human review.

**05 — Understanding over shortcuts**

I'm interested in building systems I understand, not just connecting tools and calling the result innovation.

Keep the layout simple. Use thin dividers to separate principles rather than cards with backgrounds, shadows or decorative icons.

### E. Current progress section

Section label: `03 / CURRENTLY BUILDING`

Heading:

"Still figuring things out."

Body:

"Isotope is under active development. I'm exploring agent harnesses, software observability, codebase investigation and automated testing.

There's a long way to go. This page will evolve as the project does."

Display a simple monochrome status indicator:

`● IN DEVELOPMENT`

The status should be informational, not an interactive control.

Do not invent a launch date, completion percentage or development milestones.

### F. Footer

Keep the footer extremely minimal.

Display:

"An independent engineering project by Joel Musonda."

Include:
- Copyright year: 2026.
- A link to my personal website, if its URL is available in the existing project configuration.

Do not invent social media accounts or external links.

## 4. Layout and responsiveness

### Desktop

- Use a centred content container with a sensible maximum width.
- Maintain generous horizontal and vertical spacing.
- Keep body text at a readable line length.
- Align section headings consistently.
- Use thin horizontal dividers between major sections where appropriate.

### Mobile

- All sections must adapt naturally to narrow screens.
- Navigation should remain usable without horizontal overflow.
- Reduce hero heading size appropriately.
- Preserve whitespace without making visitors scroll through unnecessarily large empty areas.
- Ensure paragraphs remain readable.
- Avoid horizontal scrolling.

The website must work on both desktop and mobile.

## 5. Interaction and animation

Keep interactions minimal.

Required:
- Navigation links scroll to the correct sections.
- Smooth scrolling where supported.
- Subtle hover states for links.
- Clear focus states for keyboard navigation.

Optional:
- A very subtle fade-in when sections enter the viewport.

Avoid:
- Parallax.
- Complex scroll-triggered animations.
- Animated backgrounds.
- Mouse-following effects.
- Loading screens.
- Unnecessary interactive elements.

The website should remain fully usable if animations are disabled.

## 6. Technical requirements

Before making changes:

1. Inspect the existing project structure.
2. Identify the framework, styling system and existing dependencies.
3. Reuse the existing architecture and conventions.
4. Avoid replacing working infrastructure or introducing unnecessary dependencies.

Implementation requirements:

- Use semantic HTML.
- Ensure accessible colour contrast.
- Use responsive CSS.
- Maintain clean component structure.
- Avoid unnecessary JavaScript.
- Ensure navigation works correctly.
- Set the browser page title to `Isotope — Software Maintenance, Rethought`.
- Add a concise meta description explaining the project.
- Use an appropriate monochrome favicon or simple text-based mark if an existing logo is unavailable.

Do not build a backend. No database, authentication, analytics integration or API is required.

## 7. Content and writing constraints

The tone should be:

- Thoughtful.
- Direct.
- Technical without unnecessary jargon.
- Honest about the project's current stage.
- Personal, but not overly sentimental.

Avoid:
- Generic startup language.
- Exaggerated claims.
- Buzzwords such as "revolutionary", "cutting-edge" and "game-changing".
- Claims of autonomous capabilities that have not been implemented.
- Generic AI-generated marketing copy.

Preserve the supplied copy unless minor grammatical adjustments are necessary.

The website should communicate that Isotope is an ongoing engineering experiment with a long-term ambition.

## 8. Explicitly out of scope

Do not build any of the following:

- Product dashboards.
- Login or registration.
- User accounts.
- Waitlists.
- Newsletter subscriptions.
- Pricing pages.
- Testimonials.
- Customer logos.
- Fake application screenshots.
- Feature comparison tables.
- Blog or documentation systems.
- Contact forms.
- Unimplemented buttons.

Do not invent product capabilities, customers or partnerships.

## 9. Definition of done

The implementation is complete when:

- [ ] The page contains all six sections.
- [ ] The supplied content is accurately represented.
- [ ] The colour palette is strictly monochromatic.
- [ ] The design is minimal and visually consistent.
- [ ] Desktop and mobile layouts work correctly.
- [ ] Navigation links work.
- [ ] Typography and spacing establish a clear hierarchy.
- [ ] Accessibility basics are respected.
- [ ] No unnecessary dependencies have been introduced.
- [ ] There are no broken links, layout overflows or console errors.
- [ ] The page clearly communicates that Isotope is under development.

## Final design principle

**Restraint is intentional.**

Do not add elements simply because the page looks empty. Whitespace is part of the design.

The result should be a small, thoughtful introduction to an engineering project that is still being built.

Build only what is specified. Do not expand the scope.

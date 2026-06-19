# Product

## Register
brand

## Users
Three readers, in priority order:

1. **Hiring manager at a product company.** Tuesday afternoon, between two meetings, skimming 12 tabs of candidates. Bright office, midday, low patience, 11 competitors one click away. They will close the tab in 4 seconds if nothing lands. They need proof, not biography.
2. **Recruiters at staffing agencies.** Pattern-matching for "serious engineer." Will bounce on anything that reads as too daring, too decorative, or too junior. Need scannable signal: stack, role-fit, shipped work.
3. **Freelance clients.** Want proof you have shipped for paying customers. Need to trust you can deliver end-to-end without hand-holding.

The design must serve all three. Restraint serves the recruiters and clients; depth of scroll serves the hiring manager who stays. The hero must resolve the 12-tab problem for all three in one glance.

## Product Purpose
Single thought after 3 seconds: **"This person ships production backends and thinks in systems."**

Single fact that must be unmistakable by the fold: **architected 30+ REST APIs.**

The purpose is to prove both halves without asserting either. "Ships" is proven by the live request log streaming real-looking API calls. "Thinks in systems" is proven by the density and structure of that log. No gradient text, no big number with a label, no quality-word without evidence above the fold.

## Brand Personality
- **Architectural** — thinks in systems and structure, not just features. The site should reward reading top-to-bottom.
- **Precise** — every detail has a reason. No filler, no decoration without purpose.
- **Reliable** — the work holds up under load. The site itself is well-engineered, not just well-decorated.
- **The engineer** archetype, plain and committed. No romanticization. Ships things that hold up under load. The engineer is expected to be bad at narrative and presentation; the site inverts that by being well-engineered AND reading clearly to a non-engineer reader.
- Motion philosophy: personality expressed in key moments, structure in the background. The request log is the signature moment; one or two micro-moments (hero name resolving, quiet hover on project cards) carry the rest. Everything else is still.

## Anti-references
Three things to avoid, all generic in full-stack / .NET portfolios:

1. **The stack-logo-wall hero** — a row of tech badges (C#, Angular, React, Docker, SQL Server) as the visual centerpiece. Inventory, not judgment. Proves nothing about how you use them.
2. **Three identical project cards** — same height, same icon, same "View on GitHub" button, no impact, no role, no outcome. Reads as a tutorial dump, not shipped work.
3. **The gradient-tagline hero** — "I build clean, scalable software" in purple-pink gradient text. All adjectives, zero evidence.

**The trust-breaking move:** a hero that says "Clean Code" or "Passionate Developer" in gradient text, with no proof of either anywhere above the fold. It instantly signals: this person asserts qualities they cannot demonstrate, so the rest of the site is probably assertions too.

Hard rule derived from this: no quality-word without evidence above the fold. If we claim it, we show it.

## Design Principles
1. **Restraint throughout, one committed moment.** The request log is the single moment of daring. Everything else is quiet typography, single accent used sparingly, no second flourish competing with the log. Recruiters who would bounce on "too daring" see a restrained site; hiring managers who linger get the signature touch.
2. **Results-driven scroll, Projects as climax.** The scroll tells a results story (D): show what has been shipped. Projects gets the strongest visual treatment after the hero. Case files, not trophies. The proof is in the specificity, not the volume. Dense and precise rather than loud.
3. **Dark, the calm dark rectangle.** Default surface is dark. Against 11 bright tabs in a Tuesday office, the dark surface pops as "tooling / serious" and earns the second look. Reads as serious engineer / tooling, which serves the recruiter audience.
4. **Motion is instrumentation, not decoration.** The request log moves because it proves a system is running. The hero name resolves because it signals craft. Nothing else moves much. prefers-reduced-motion always respected; the log resolves to a static final state.
5. **One accent, committed use, never decorative.** A single signal color, used for status codes in the log and for the one or two moments that matter. No gradient text. No second accent competing.

## Accessibility & Inclusion
- WCAG AA contrast minimum on all text and UI. Test with a real contrast checker, not eyeballing.
- prefers-reduced-motion always respected. The request log resolves to a static final state; all entrance animations degrade to visible.
- Keyboard-navigable, semantic HTML throughout.
- No em dashes in copy. Use commas, colons, semicolons, periods, parentheses.
- OKLCH color, never #000 or #fff. Tint every neutral toward the brand hue.
- Body line length capped at 65 to 75ch.

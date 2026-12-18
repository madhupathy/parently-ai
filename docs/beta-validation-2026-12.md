# Beta validation: December 17, 2026 – January 15, 2027

## Hypothesis
Parents return for a source-linked action brief, not a generic chatbot. Start with a fictional sample before asking for mailbox access.

## Owner-shared invitation
I'm testing a small tool that turns school and daycare updates into a daily list of deadlines and action items. Would you try the fictional demo at https://parently-ai.com/ and tell me what would make it useful? No need to connect your inbox or share children's information.

## Interview questions
- Tell me about the last school deadline you nearly missed. What happened?
- Which channels do you check, and how often?
- Which details would you need to trust an extracted deadline?
- Would a sample brief be useful enough to try again tomorrow? Why?
- What permissions would you be comfortable granting?

## Measurement (proposed, not implemented)
Count only opt-in adult beta participants. Aggregate sample views, onboarding starts/completions, and weekly brief views; no message content, child names, or identifiers in analytics. Report denominators and missing data. Targets: 20 families, 10 weekly active, 50% four-week retention among eligible cohorts, 30 minutes saved weekly by self-report, 95% deadline accuracy on reviewed synthetic fixtures. Do not report zero privacy incidents as proof of security.

## Release checklist
- Build and typecheck frontend; run backend regression and migration checks where applicable.
- Sample opens without auth or AI; no real school contacts; mobile labels wrap.
- Check original-source coverage and uncertainty; no unsupported direct integration claims.
- Verify production frontend/backend health and deployed SHA after merge.
- Keep billing changes separate until server-side purchase disabling and atomic cost limits are tested; no new paid services.

## Research
- https://www.reddit.com/r/Parenting/comments/1rge5hi/anyone_else_struggling_at_keeping_up_with_the/ — February 27, 2026: notification overload and an existing Claude workaround; anecdotal evidence.
- https://help.mybrightwheel.com/en/articles/5243986-subscribe-for-daily-updates-on-your-child-s-activities — reports exclude messages and paperwork; missing checkout may prevent delivery.
- https://developers.google.com/workspace/gmail/api/auth/scopes — restricted scopes and security assessment requirements; public rollout remains gated.


## Dec 18 sample handoff (not yet released)
Direct URL after release: https://parently-ai.com/sample. Signed-out sample first, Google beta secondary. The sample is hand-authored, not evidence of extraction accuracy.

Synthetic cases: Grade 1 receipt requests birth certificate and proof of residence, no deadline, no verified upload, no offer. Duplicate receipt yields one action. Separate next-year Grade 2 opening is not an offer. Distinct Grade 2 offer corrected from Jan 12 to Jan 13, 2027 at 5 p.m. America/Chicago; one active deadline with correction evidence, Grade 1 unchanged. Compare correct/missed actions, time to first correct answer, and voluntary return against usual workflow for consenting adults only. Report aggregate denominators; no family records.

Release gate: frontend build and typecheck, signed-out direct navigation at 320 and 390px, keyboard Tab/Enter/Space source disclosure, browser Back and homepage link, no auth redirect or AI call, no horizontal overflow. Do not invite users before these pass. AI coding agent used; browser and build validation pending.

Research Dec 18: https://www.reddit.com/r/UKParenting/comments/1ym5gbt/how_many_emails_has_your_school_sent_you_this/ (Dec 16, 2026) describes important changes hidden in repeated subject lines. Deduplicate exact receipts, not distinct corrections. https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ supports keyboard-accessible source disclosure.

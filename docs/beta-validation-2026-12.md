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

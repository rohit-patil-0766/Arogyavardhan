<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the funnel in the index route and its booking destination and supplied proof in site-content so missing business details remain centralized.
- Keep booking entry points in one shared provider; database RPCs own availability and atomic confirmation, serializing changes on the singleton settings row and enforcing nonoverlapping appointment ranges to prevent double bookings.
- Owner availability and appointment access require a protected owner role assigned outside public signup; new accounts cannot self-promote, and unconfigured availability exposes no bookable slots.
- Keep owner management on a separate protected appointment route and public booking in the shared dialog; all schedule changes and booking confirmations use the same transaction advisory lock so availability edits cannot race confirmations.
- Keep the introduction video in a single reusable player with a centralized source and an explicit unavailable state so missing footage is never replaced with unrelated media.

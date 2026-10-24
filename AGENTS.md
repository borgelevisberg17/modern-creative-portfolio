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

## Project rules
- Site content (services, prices, projects, cases) lives in src/lib/site-data.ts; pages read from it so copy/prices change in one place.
- Quote simulator math lives in src/lib/pricing.ts with tests in src/test/pricing.test.ts; keep UI free of pricing logic.
- Animations use framer-motion via src/components/site/Reveal.tsx; shared header/footer in src/components/site/Layout.tsx mounted in __root.

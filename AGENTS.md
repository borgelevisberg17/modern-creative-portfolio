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
- Service detail explanations, illustrative scenarios, preparation, scope notes and FAQs live in serviceGuides in site-data.ts; the shared detail page renders them without duplicating commercial content.
- Project screenshots use asset pointers and retain their verified public source URL in site data; unavailable screenshots render an honest fallback rather than a substitute or invented domain.
- Product detail narratives and chapter image provenance live in projectStories in site-data.ts; shared editorial views explain capabilities without claiming measured results or imitating private interfaces.
- Quote simulator math lives in src/lib/pricing.ts with tests in src/test/pricing.test.ts; keep UI free of pricing logic.
- Site uses separate pages (/, /servicos, /servicos/$id, /processo, /processo/$id (steps in processSteps), /portfolio, /portfolio/$slug, /sobre, /contacto) with Neuron-style sections; /precos redirects to /servicos to keep old links.
- Shared header/footer live in src/components/site/Layout.tsx mounted in __root; content stays visible without scroll-triggered animation to avoid reveal and scroll failures.
- Contact actions use company details from site-data.ts and open email, telephone or WhatsApp directly; do not show a received-message confirmation without actual delivery.

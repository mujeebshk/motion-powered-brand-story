<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- Shared page sections live in src/components (not exported from route files) so route code-splitting stays safe.
- Tool/platform logos are listed once in src/components/tools.ts and reused by every section that shows them, so adding a logo updates the whole site.
- The globe is a custom canvas renderer (src/components/globe.tsx) that loads d3-geo/topojson/world-atlas inside useEffect, keeping SSR free of browser-only work.
- Blog articles live as data in src/components/blog-posts.ts and render through /blog and /blog/$slug, so a new article is one new entry, not a new page.
- The Home opening is a full-viewport cinematic scene in src/components/cinematic-hero.tsx: centered brand typography, local floating campaign imagery, pointer depth and scroll-driven exits; the draggable globe remains available in shared global-reach sections.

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

## Project rules

- Portfolio projects live in `src/lib/portfolio.ts`; pages render from that list. Why: real projects can replace samples by editing one file.
- A portfolio entry with a fictional brand keeps `isSample: true`; the sample label and notices derive from that flag. Why: sample work must never read as client work.
- Navigation items and the core service list live in `src/lib/site.ts`. Why: header, footer and pages stay in sync.
- The site header and footer render in `src/routes/__root.tsx` around `<Outlet />`. Why: one shared layout.
- The audit request form validates with the schema in `src/lib/audit-request.ts` and inserts into `audit_requests` from the browser; visitors can insert only, never read. Why: requests hold personal details.
- Colors, fonts and button styles are tokens/utilities in `src/styles.css` (`btn`, `btn-signal`, `eyebrow`, `container-site`); no hard-coded color classes in components. Why: one place to restyle.

- Sitemap URLs derive from router staticData.sitemap decisions and the public portfolio collection in `src/lib/portfolio.ts`; update the sitemap public origin when the hosting address changes. Why: public pages stay discoverable without indexing unknown projects or preview URLs.

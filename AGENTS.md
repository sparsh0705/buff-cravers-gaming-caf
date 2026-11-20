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

- Front-end-only prototype: booking, cart, tournament and contact flows simulate submission client-side; no backend until the user asks for one. Why: brief requires a functional demo without real payments or auth.
- Business rules (station ranges, opening hours, roster sizes, package pricing) live in `src/lib/validation.ts` and `src/lib/booking.ts`, covered by `src/test/rules.test.ts`. Why: one source of truth for UI and tests.
- Menu data lives in `src/lib/menu-data.ts`; the cart stores only item ids + quantities in localStorage. Why: prices always come from the menu, never stale storage.
- Shared shell (Navbar, Footer, CartSheet, Toaster) mounts once in `src/routes/__root.tsx` inside `CartProvider`. Why: the order drawer must open from any page.
- All demo data (events, leaderboard, address, prices) must carry a visible prototype label via `PrototypeBadge`/`PrototypeNote`. Why: never present fictional content as verified fact.

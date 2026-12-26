# philately-england-machin-cancels-1967-2002

Cancel/postmark ledger for the Machin definitive collection of Kevin J.S. Duska Jr., England, 1967–2002.

The unit of record here is **the cancel**, not the stamp. A stamp is the carrier; what gets catalogued, searched and ranked is the strike on it — office, date, type, legibility.

## What's in here

| Path | What it is |
|---|---|
| `data/cancels.csv` | The ledger. One row per catalogued item. Append-only in practice. |
| `data/offices.csv` | Office → head post office → historic county → postcode area lookup. **Seed data, verify before relying on it.** |
| `data/vocab.csv` | Controlled vocabularies for `cancel_type`, `region`, `legibility`, `format`, `flags`. |
| `SCHEMA.md` | Field-by-field definition of the ledger. Read before first entry. |
| `SIGNIFICANCE.md` | What counts as a significant cancel, why, and the triage checklist. |
| `PHYSICAL-SORTING.md` | The physical intake → reading → filing → storage system, soaking rules and marking rules. |
| `index.html` | Searchable front end. Reads the CSV directly, no build step. |
| `add.html` | Entry helper. Fill the form, copy the CSV line, paste into `data/cancels.csv`. |
| `tools/validate.py` | Schema + vocabulary + date sanity check. Run before committing a batch. |
| `images/` | Photographs, named `<id>.jpg`. Empty until the phone is charged. |

## Front end

Static. No framework, no build, no dependencies. It fetches `data/cancels.csv` at load and does everything client-side.

**Local:**

```sh
python3 -m http.server 8000
# http://localhost:8000
```

It must be served over HTTP — opening `index.html` as a `file://` URL will fail the fetch.

**Published:** Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

Three views:

- **Ledger** — full-text search plus facets (region, county, postcode area, cancel type, decade, tier, legibility). Click a row for detail.
- **Geography** — counts by historic county, postcode area and head post office. This is the view to work from when filing physically.
- **Triage** — flagged significant items, items with unresolved fields that need another look under the loupe, and significant items not yet photographed.

## Entry workflow

1. Read the strike. Log what you **actually see** in `office_text` and `date_text`, including gaps — `[]ANCHEST[]`, `17 JAN 8[]`. Verbatim, always.
2. Put your interpretation in the resolved fields (`office`, `date_iso`, `county`). Leave them blank rather than guessing; blank is a queryable state, a wrong guess is not.
3. Photograph before soaking. Read `PHYSICAL-SORTING.md` §4 before soaking anything at all, and §6 before writing an id on anything.
4. `python3 tools/validate.py` then commit.

## Scope

**Every Machin cancel is in scope.** Any denomination, any date in the window, any cancel type, **any region**. A Machin struck in Oban, Cardiff, Belfast, Douglas, at an FPO or aboard ship belongs in this ledger exactly as much as one struck in Manchester. `region` is an attribute of the strike, not a gate on entry — it exists so England can be *counted* separately, never so anything gets *excluded*.

England is where the collection's weight sits and what the repo is named for. It is not a filter.

1967–2002: the 1967 start is the Machin's introduction, 5 June 1967, pre-decimal; 2002 is the cut-off chosen for this collection.

### What a Machin is, and is not

A **Machin** is the stamp design — Arnold Machin's profile of the Queen. A **machine cancel** is a method of applying a postmark. They are different things and the repo name means the first. This ledger catalogues cancels *on Machins*, by whatever method: handstamp, machine die, skeleton, manuscript. `machine-slogan` and `machine-wavy` are two `cancel_type` values among twenty here, not the subject.

### Stamps outside the series

A commemorative, a regional, a Wilding, a pre-1967 definitive — not Machins, so not rows in `data/cancels.csv`. Not because the cancel is uninteresting, but because the moment one ledger holds two series, `denom` stops meaning one thing and the pre-decimal date rules start firing on stamps they were never written for.

Those go to **their own repo, cross-referenced with this one**, when we get there. Until that repo exists:

- Park them physically in a labelled holding box — not the county binders, not the `SIG-` card box — noted by source and date, the way an intake tray is.
- Photograph anything that looks tier 2+ now, while it is in your hands.
- When the sibling repo exists, its items get their own series prefix (`CM-`, `RG-`, `WL-`) and the link is recorded in the `xref` column at both ends. The id scheme was built for this: a fixed prefix plus five digits means two repos can never collide, and a cross-reference is unambiguous without a lookup table.

The `xref` column is live now, so a cross-reference can be written the day the other side has an id — including Machin-to-Machin links within this repo, where one cover carried two stamps or one stamp took two strikes.

## Caveat

Nothing in this repo is an appraisal. `SIGNIFICANCE.md` ranks items by *collector interest and scarcity of the postal event*, which correlates with but is not the same thing as catalogue or market value. Anything in tier 3 should be checked against a current specialised catalogue or put in front of a dealer or society before you act on it.

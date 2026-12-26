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

**Machin definitives only.** Not machine cancels — a Machin is the stamp design (Arnold Machin's profile, introduced 5 June 1967), a machine cancel is a method of application. This repo catalogues cancels *on Machins*, by whatever method applied: handstamps, machine dies, skeletons, manuscript. A machine cancel is one `cancel_type` among twenty here, not the subject.

England, 1967–2002. The 1967 start is the Machin's introduction, pre-decimal; 2002 is the cut-off chosen for this collection.

### Two kinds of out-of-scope, handled differently

**Out-of-area strikes still get logged.** Scotland, Wales, Northern Ireland, Channel Islands, Isle of Man, BFPO, ship mail — if a Machin turns up cancelled there, it goes in the ledger tagged by `region`, so it can be filtered out of the England counts or pulled as its own group. A GB Machin cancelled in the Channel Islands or Isle of Man after those administrations went independent is itself an anomaly worth flagging, not a filing error.

**Out-of-series stamps do not.** A commemorative, a regional, a Wilding, a pre-1967 definitive — these are not Machins, and they do not go in `data/cancels.csv` whatever is struck on them. The ledger stays one series, because the moment it holds two the denomination field stops meaning one thing and the pre-decimal date rules start firing on stamps they were never written for.

That is a cataloguing rule, not a throw-it-away rule. A superb skeleton or a 1971 strike-window date on a commemorative is still a superb cancel. Park those physically in a labelled holding box — not in the county binders, not in the `SIG-` card box — with the strike photographed and the box noted by source and date, exactly as an intake tray is. They are logged when they get their own repo and their own series prefix; the id scheme already anticipates that (`WC-`, `RG-`, and so on). Until then the holding box is their ledger, so keep it small and keep it labelled.

## Caveat

Nothing in this repo is an appraisal. `SIGNIFICANCE.md` ranks items by *collector interest and scarcity of the postal event*, which correlates with but is not the same thing as catalogue or market value. Anything in tier 3 should be checked against a current specialised catalogue or put in front of a dealer or society before you act on it.

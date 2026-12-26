# Significance

What makes a Machin-era cancel worth more than the three seconds it took to read.

The short version: **the stamp is almost never the interesting part.** Machin definitives were printed in the tens of billions, and a used common-value Machin is worth nothing. What carries interest is the *postal event* the strike records — an office that barely existed, a date that shouldn't have a strike on it at all, a handstamp improvised because the real one broke, a route that no longer exists.

So: rank the strike, not the stamp.

## Tiers

| Tier | Meaning | What you do with it |
|---|---|---|
| **0 — routine** | Common town CDS, machine wavy lines, partial strikes with nothing unusual. The overwhelming majority. | Log it, file it by geography, move on. Bulk material. |
| **1 — notable** | Clean full strike, identifiable small office, legible slogan, a good date. Worth having, worth finding again. | Log it, file it, mark the card. |
| **2 — significant** | The postal event is scarce: unusual office type, anomalous date, improvised handstamp, routes and services now gone. | Pull it out of bulk storage into the significant-items card box. Photograph properly. Do not pencil the item itself. |
| **3 — exceptional / verify** | Either genuinely rare, or too good to be what it looks like. | Do not clean it, do not soak it, do not trim the piece, do not mark it. Photograph, then get a second opinion before doing anything else. |

The front end computes a tier from the mechanical rules below. A `tier` value you type into the ledger always overrides it — the rules can't see what's in front of you.

## The mechanical rules

These fire automatically off the data. You don't need to type the flags.

### Date-driven

| Flag | Condition | Tier | Why |
|---|---|---|---|
| `strike-1971` | `date_iso` between 1971-01-20 and 1971-03-07 | 2 | The national postal strike. Official mail essentially stopped for about seven weeks. A genuine GPO datestamp inside that window is anomalous by definition — emergency services, authorised exemptions, or a misdated die. All three are interesting. Private "strike post" labels and carrier marks from the same window are their own collecting field. |
| `decimal-day` | `date_iso` = 1971-02-15 | 2 | Decimal Day. It falls inside the strike window, which compounds it — a 15 February 1971 strike is doubly odd. |
| `predecimal-late` | `denom` ends in `d` and `date_iso` after 1971-08-31 | 2 | Pre-decimal ½d, 1d and 3d ceased to be valid for postage at the end of August 1971. A later strike means a tolerated late use, a philatelic contrivance, or a misread date. Worth resolving which. |
| `odd-date` | 25 December, 29 February, or a Sunday | 1 | Days with little or no normal collection and sorting. Christmas Day strikes are usually pressure-period overflow; leap days are simply scarce; Sundays imply a specific service. |
| `date-impossible` | `date_iso` fails calendar validation | 2 | Either you misread it, or the die was set wrong. Misset dies are collected. Check which first. |

### Cancel-type-driven

| Flag | `cancel_type` | Tier | Why |
|---|---|---|---|
| `skeleton` | `skeleton` | 2 | A skeleton datestamp is movable type in a plain frame, issued when an office's proper stamp is broken, lost, or the office is brand new or temporary. By construction it was only ever in use for a short window at one place. Specialists collect these hard. Always keep, always photograph. |
| `tpo` | `tpo` | 2 | Travelling Post Office — sorting carriages on the railway network. A whole collecting field; the service was progressively cut back and ended in the 2000s. Route and direction matter, so record every scrap of the inscription. |
| `paquebot` | `paquebot` | 2 | Ship mail landed and cancelled at a port, or struck aboard. Records a maritime route. |
| `fpo-bfpo` | `fpo-bfpo` | 2 | Field Post Office / British Forces Post Office. The numbered FPO identifies a unit's location, which is precisely what was being concealed at the time — Falklands 1982, the Gulf 1990–91, Bosnia and Kosovo in the 1990s all produced collected FPO material. |
| `instructional` | `instructional` | 2 | Returned to sender, gone away, insufficiently addressed, found open, missent, damaged by fire or water. These record what happened to the item, which is more than most covers do. |
| `registered` | `registered` | 1 | Registered oval handstamps carry office and often a serial. |
| `parcel` | `parcel` | 1 | Parcel-post cancels are under-collected and often large and legible. |
| `philatelic` | `philatelic` | 1 | Philatelic Bureau and philatelic-counter strikes. Common and deliberate, so rarely scarce — but precisely dated, which makes them useful reference points. |
| `pen` | `pen` | 1 | Manuscript cancel. On GB in this period it usually means an office without a working handstamp, i.e. the same circumstance that produces skeletons. |

### Geography-driven

| Flag | Condition | Tier | Why |
|---|---|---|---|
| `offshore-admin` | `region` is `channel-islands` or `isle-of-man` | 2 | Both ran their own postal administrations from the start of the 1970s. A GB Machin properly cancelled there afterwards is an anomaly — late use, a visitor's mail, or a misread office. |
| `forces-or-ship` | `region` is `bfpo` or `ship` | 2 | As above under cancel type. |
| `outside-england` | `region` is neither `england` nor `unknown` | 0 | Not significant in itself, and **not an exclusion** — every Machin cancel belongs in the ledger whatever the region. The flag exists so Scottish, Welsh and Northern Irish strikes can be counted as their own group rather than silently diluting the England figures. |

### Condition-driven

| Flag | Condition | Tier | Why |
|---|---|---|---|
| `sotn` | `strike` = 5 and `legibility` = `full` | 1 | Socked-on-the-nose: a complete circular strike, centred, office and date both fully readable. This upgrades any item regardless of how common the office is, because most strikes are clipped, doubled or smeared. The baseline standard for a collection worth keeping. |
| `slogan` | `slogan` not empty | 1 | Slogan dies are collected as a field in their own right — campaigns, short runs, regional variants, and dies that kept running after the campaign ended. |

## What the rules can't see

Check these by eye. If one applies, set `tier` manually and write why in `notes`.

1. **Small and closed offices.** A sub-post office that served a village for six years and shut is scarcer than any date. The rules have no gazetteer of closures; your eye and the society literature do. This is the single biggest source of tier-2 material the automation will miss.
2. **First and last day of an office.** The last strike before a closure, or the first of a new office, is collected specifically. Only findable by knowing the office's dates.
3. **Rate correlation.** A stamp paying a rate that existed for a matter of weeks, cancelled inside that window, evidences the rate. GB rates changed often across 1967–2002.
4. **High values with a commercial strike.** The large-format £1–£5 Machins of the late 1970s and 1980s mostly survive cancelled-to-order or philatelically. One with a genuine dated commercial CDS, on piece, is a different animal. Keep on piece.
5. **Island and remote offices.** Scilly, Lundy, the Hebrides, Orkney and Shetland sub-offices, Holy Island. Low volume, often seasonal.
6. **Northern Ireland, 1969–1998.** Offices damaged, destroyed, relocated or closed during the Troubles. Dates and places both matter, and the material is genuinely scarce.
7. **Experimental machines and trials.** Coded machine marks, trial dies, postcode-campaign machines. Hard to spot without reference; if a machine strike looks structurally wrong, flag it.
8. **Error dies.** Inverted year, transposed month, wrong year slug, broken or missing letters. These are collected, and they are also the main reason a date looks impossible.
9. **Anything too good.** A perfect strike of a rare office on a common stamp is the classic profile of a faked cancel. Tier 3 and a second opinion.

## Triage checklist

Run this on anything that isn't obviously tier 0. Three minutes with a loupe.

1. **Is the office readable?** If yes, is it somewhere you've never seen before? → likely 2.
2. **Is the date inside 20 Jan – 7 Mar 1971?** → 2, automatically.
3. **Is the denomination pre-decimal with a post-August-1971 date?** → resolve it. Misread, or genuine late use.
4. **Is the frame a plain skeleton, or is the type uneven?** → skeleton, 2, photograph.
5. **Does the inscription contain a number, a route, or `FPO`/`BFPO`/`PAQUEBOT`/`T.P.O.`?** → 2.
6. **Is there a second marking — instructional, registered, postage due?** → 2, keep on piece.
7. **Does the strike run off the stamp onto the envelope?** → **do not soak.** Cut on piece. See `PHYSICAL-SORTING.md` §4.
8. **Is it a complete, centred, fully legible circle?** → at least 1 whatever else is true.
9. **Does anything about it look too clean for what it claims?** → 3, hands off, second opinion.

## On value

This document ranks *interest*, not price. The two correlate loosely, and the correlation breaks exactly where it matters — a tier-3 item can be worth very little if the market for that speciality is thin, and a tier-1 socked-on-the-nose common town strike can sell steadily to someone building that county. Before acting on anything in tier 3, check a current specialised catalogue and put it in front of a dealer or a society. Nothing here is an appraisal.

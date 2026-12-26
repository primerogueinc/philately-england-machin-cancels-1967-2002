# Ledger schema

`data/cancels.csv` — UTF-8, comma-separated, RFC 4180 quoting. One row per catalogued item.

An "item" is normally one stamp bearing one strike. Exceptions:

- One stamp with **two strikes** (re-cancelled, or a slogan die plus a later handstamp) → two rows, same `location`, cross-reference in `notes`.
- A **multiple** (pair, strip, block) under one strike → one row, note the multiple in `notes`.
- A **piece or cover** carrying several stamps and one strike → one row, `format` = `on-piece`/`on-cover`. For a mixed franking, join the denominations with `+` in descending value order — `10p+2p+½p` — and put the total in `notes`. Flag it `mixed-franking`. The total is the point: a franking adds up to a rate, and the rate is datable evidence the single stamps do not carry on their own.

## Fields

### Identity

| Field | Required | Format | Notes |
|---|---|---|---|
| `id` | yes |  `MC-00147` | Sequential, zero-padded to five. Never reused, never renumbered. Scheme and rationale in `PHYSICAL-SORTING.md` §5.1; where it physically gets written, §6. |
| `entered` | yes | `YYYY-MM-DD` | Date you logged it, not the date on the strike. |

### The stamp

| Field | Required | Format | Notes |
|---|---|---|---|
| `denom` | yes | `4d`, `2½p`, `26p`, `£1` | As printed. Pre-decimal values end in `d`, decimal in `p`. The validator and the significance rules both key off that suffix — keep it exact. |
| `colour` | no | free text | Only if you're confident. Machin shades are a specialist minefield; `notes` is a better home for uncertainty. |
| `sg` | no | e.g. `SG 731` | Stanley Gibbons number if identified. Leave blank freely — many Machins can't be pinned without phosphor/gum/perf examination. |
| `format` | yes | vocab | `off-paper`, `on-piece`, `on-cover`, `mint`. See §4 of the physical doc on when *not* to soak. |

### The strike, as read

These two fields are the raw observation. They are never corrected, only supplemented.

| Field | Required | Format | Notes |
|---|---|---|---|
| `office_text` | yes | verbatim | Exactly the characters visible. Mark missing runs with `[]`: `[]ANCHEST[]`, `WOLV[]`. If nothing of the office is visible, write `[]`. |
| `date_text` | yes | verbatim | Exactly as struck: `17 JAN 68`, `15.II.71`, `[] FEB 8[]`. If no date is visible, `[]`. |
| `time_text` | no | verbatim | `6-PM`, `1215`, `9.15AM`. Collection or sorting time. |

### The strike, resolved

Your interpretation. **Blank beats a guess.** A blank field shows up in Triage and gets revisited; a wrong guess propagates silently into every count and facet in the front end.

| Field | Required | Format | Notes |
|---|---|---|---|
| `office` | no | proper name | `Manchester`, `Chipping Sodbury`, `London W.1`. |
| `hpo` | no | proper name | Head post office the office reported to. Drives the physical filing hierarchy. |
| `town` | no | proper name | Where it actually is, where that differs from the office name. |
| `county` | no | historic county | **Pre-1974 county.** `Lancashire`, `Yorkshire (West Riding)`, `Middlesex`, `London`. Period-correct and matches how older collections and society literature are filed. Do not use post-1974 or post-1996 administrative units. |
| `postcode_area` | no | `M`, `SW`, `TR` | Letters only, no district digits. Modern and stable — use it as the cross-axis to `county`, which drifts. |
| `region` | yes | vocab | `england`, `scotland`, `wales`, `northern-ireland`, `channel-islands`, `isle-of-man`, `bfpo`, `ship`, `unknown`. Default `england`; `unknown` is legitimate and common. |
| `date_iso` | no | `YYYY-MM-DD`, `YYYY-MM`, `YYYY` | Truncate to what you can actually establish. `1985-01` is an honest answer; inventing a day is not. |
| `lat`, `lon` | no | decimal degrees | Optional. Only for offices you've positively identified. |

### Classification

| Field | Required | Format | Notes |
|---|---|---|---|
| `cancel_type` | yes | vocab | See `data/vocab.csv`. `handstamp-unknown` when you can see it's a handstamp but not which. |
| `cancel_subtype` | no | free text | Bridge/arc style, counter number, and **any code at the base of the strike** — a letter, number or symbol identifying which die or counter at that office struck it. Record it; it is what separates several dies at one office. |
| `slogan` | no | verbatim | Slogan die text, exactly as struck, lines joined with ` / `. |
| `machine_id` | no | free text | `Krag`, `Universal`, `Transorma`, coded machine marks. |
| `diameter_mm` | no | number | Circular strikes. Measure the outer ring. Useful for separating single-ring types. |

### Condition and rank

| Field | Required | Format | Notes |
|---|---|---|---|
| `strike` | yes | `1`–`5` | Quality of the impression. 1 = smeared/illegible, 3 = clear but clipped or off-centre, 5 = full, crisp, centred — socked-on-the-nose. |
| `legibility` | yes | vocab | `full` (office and date both fully readable), `partial` (one readable, or both partly), `fragment` (neither resolvable). |
| `tier` | no | `0`–`3` | **Your** significance rank. Leave blank to accept the rule-derived tier the front end computes. Set it only to override — a manual tier always wins. |
| `flags` | no | `;`-separated | Significance tokens from `SIGNIFICANCE.md`. Rule-derived flags are added automatically and need not be typed; use this for ones only you can see. |

### Housekeeping

| Field | Required | Format | Notes |
|---|---|---|---|
| `location` | yes | `ENG-LAN-M-04` | Physical filing address. Scheme in `PHYSICAL-SORTING.md` §5. |
| `photo` | no | `images/MC-00147.jpg` | Repo-relative path. |
| `xref` | no | `;`-separated ids | Cross-references. A bare id (`MC-00210`) for a link inside this repo — the other stamp on the same cover, the second strike on the same stamp. `repo#id` (`commemoratives#CM-00042`) for a link into a sibling series repo. Written at both ends. |
| `notes` | no | free text | Everything else. Cross-references, doubts, instructional markings, why you ranked it as you did. |

## Column order

```
id,entered,denom,colour,sg,format,office_text,office,hpo,town,county,postcode_area,region,lat,lon,date_text,date_iso,time_text,cancel_type,cancel_subtype,slogan,machine_id,diameter_mm,strike,legibility,tier,flags,location,photo,xref,notes
```

Do not reorder. `add.html` and `tools/validate.py` both assume it.

## Rules of the ledger

1. **Raw before resolved.** `office_text` and `date_text` are evidence. `office` and `date_iso` are inference. Never overwrite the first with the second.
2. **Blank is a value.** It means "not established" and it is queryable. Guessing destroys that.
3. **Append, don't rewrite.** Corrections are edits to the resolved fields of an existing row; never renumber, never delete a row. A misidentification is itself data — record the correction in `notes`.
4. **Photograph before soaking.** The strike you destroy is not recoverable from the ledger.
5. **One id, one physical item, forever.**

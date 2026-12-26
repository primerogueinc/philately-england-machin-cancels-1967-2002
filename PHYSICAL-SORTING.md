# Physical sorting and storage

The system has four stations and one rule: **an item is only ever in one station, and it only ever moves forward.** Intake → Reading → Sorting → Storage. No item goes back upstream. That is what keeps a 20,000-piece accumulation from becoming a 20,000-piece pile.

## 1. Why geography is the primary axis

You have three plausible filing axes — geography, cancel type, and date — and only one of them can be physical. The other two live in the ledger, where the front end can pivot on them instantly and for free.

Geography wins the physical axis because:

- It is how postal history is collected, sold, exhibited and written about. A county-filed collection can be shown to a society, broken out for sale, or compared against reference literature. A type-filed one cannot.
- It is the axis you can determine *without* having resolved anything else. You can read `MANCHESTER` off a smeared strike with no legible date at all.
- It is stable. An office's county does not change; your opinion about its cancel type sometimes does.
- Duplicates become visible. Forty strikes from the same small office, filed together, is a fact you can see. Scattered by date, it is not.

Date and type stay in the data. Never re-file physically by them.

## 2. The hierarchy

```
REGION          england (default) | scotland | wales | northern-ireland |
                channel-islands | isle-of-man | bfpo | ship | unknown
  └─ COUNTY     historic, pre-1974: Lancashire, Yorkshire (West Riding),
                Middlesex, London, …
      └─ DIVIDER    postcode area, used as the divider label within the binder
          └─ CARD   one card per office where volume allows, offices alphabetical
```

Three notes on this.

**Pre-1974 counties, not modern ones.** The collection sits in 1967–2002, which straddles the 1974 reorganisation and the 1990s unitary changes. Filing by historic county is period-correct, matches the society and catalogue literature, and — crucially — does not change under you. `postcode_area` gives you the modern cross-axis whenever you want it.

**London is its own pseudo-county.** The eight postal districts (EC, WC, N, NW, SE, SW, W, E) get their own binder ahead of the counties, subdivided by district. London volume will dwarf everything else; do not bury it inside Middlesex.

**`unknown` is a real binder, not a failure.** Fragments with no readable office go there and stay there until something resolves them. Expect it to be one of your largest sections early and to shrink as your eye improves. Do not guess items out of it.

## 3. The four stations

### Station 1 — Intake

Stacking trays or labelled shoeboxes. Nothing here has been read. Label each by source and date received, because provenance matters for working out what a lot actually is: `KILOWARE 2026-12 / eBay lot 4`.

Keep intake physically separate from everything else. Material that has been read must never end up back in an intake tray.

### Station 2 — Reading

One permanent, lit, uncluttered surface. Setting it up once is the difference between reading three hundred strikes an evening and forty.

- **Black sorting tray or black card.** Not optional. A partial strike that is invisible on white is often fully legible on black, and watermarks and thins show up immediately.
- **10× loupe.** 10× is the working magnification; 20×+ for suspected fakes and die errors.
- **Longwave UV lamp.** For phosphor bands, which separate Machin printings and tell you when you are looking at a phosphor variety rather than a shade.
- **Strong, neutral, raking light.** A desk lamp you can swing low. Raking light across a strike at a shallow angle resolves impressions that flat light flattens out.
- **Stamp tongs, spade-tip.** Fingers transfer oil, and oil is permanent.
- **Perforation gauge and millimetre rule.** The rule is for `diameter_mm`.
- **2B pencil, chisel-dressed.** See §6.
- **Camera on a small copy stand or phone clamp**, lit from both sides. Shoot every tier-2 and tier-3 item before it goes anywhere.

Workflow at this station, per item: read → log the row in the ledger → assign `id` and `location` → photograph if tier 2+ → place in the Station 3 sorting grid. One item is fully done before the next is picked up. Batching the ledger entry "for later" is how a pile becomes unsearchable.

### Station 3 — Sorting grid

A tray or box lid divided into compartments, one per county currently in play, plus `unknown` and `significant`. Items land here straight from reading, already logged, and accumulate until a compartment is full enough to file in one pass. This is a buffer, not storage — nothing lives here longer than a session or two.

### Station 4 — Storage

**The collection is on paper.** That decides the furniture, and it rules out the obvious answer. Stockcards with clear strips are built to the dimensions of a stamp; a piece carries 5 mm of margin on every side at minimum, often much more, and will not sit in a Hagner strip without trimming it down to something that is no longer a piece. Binders are the right answer for soaked material. They are the wrong answer for this.

**Pieces go in boxes, upright, behind rigid dividers.** This is ordinary postal-history practice and it keeps the one virtue that matters: insertion. A box with dividers takes a new item at any point in the sequence without disturbing anything either side of it, which is the same reason binders beat bound stockbooks for loose stamps.

Two systems, as before, and the split is unchanged — only the containers differ:

**Bulk (tiers 0–1): a card-index or cover box, dividers per postcode area.**

Archival card boxes, items standing upright, rigid divider per divider-segment of the location code. Keep them snug but not compressed: overpacked and you press the strikes flat, underpacked and everything slumps and curls. A filler block at the back solves both.

**Significant (tiers 2–3): individual 102 cards or cover sleeves, separate box.**

One item per card or sleeve, `SIG-<id>`, lidded box or shallow drawer. Separated from bulk so a tier-3 item is never handled during routine filing and never soaked by accident in a later session.

#### Trimming

A piece has to be a workable size to file, and most of this material can be trimmed to something uniform. The rule is a floor, not a target:

**Never closer than 5 mm to the stamp, and never closer than 5 mm to any marking** — the strike, a second handstamp, a backstamp, manuscript, a label, a seal. Trim to the smallest size that satisfies both, and keep one size for single-stamp pieces so they file squarely.

**Do not trim at all:**

- Anything tier 2–3.
- Anything with a second marking, because the spatial relationship between the two marks is itself evidence.
- Anything where you cannot yet tell what else is on the paper. Trim is irreversible; reading is not.

Trim once, at filing, after the item is logged and photographed — never during reading.

### Before the binders arrive

Station 4 assumes stockcards, binders and a card box you may not have yet. Until they turn up, glassine envelopes are the correct interim material — the risk is never the glassine, it is what you put in it together.

**Split by acid source, not by convenience.** With everything on paper there is no clean "loose stamps" envelope to separate out, so the split is by paper type — the paper is the aggressor and some of it is much worse than the rest:

1. **Brown kraft.** Unbleached and lignin-rich, the most acidic thing in the collection, and it migrates into whatever it touches over months. Kraft goes on its own and shares with nothing.
2. **White and manila envelope paper.** Acidic too, but far less aggressive. Safe in bulk together.
3. **Anything already logged.** An item with an id has a ledger row pointing at it. Lose track of which object that row describes and the row becomes fiction. Logged items stay findable, and tier 2+ items get their own envelope each.

Interleaving with acid-free card between kraft and anything else buys you time if you are short of envelopes. It is a stopgap, not a fix.

**Pencil the glassine, not just the contents.** Source, date, and the id range if logged. A labelled envelope keeps provenance for free; an unlabelled one destroys it the moment two get stacked.

**Three things that spoil an interim glassine:**

- **Fully dry before it goes in.** Anything soaked in the last day cockles and offsets inside a closed envelope. 24 hours under weight first.
- **Don't let them slide.** Loose stamps shifting against each other in a part-empty envelope abrade perfs and smear soft cancels. Fill it or fold it down.
- **Don't stack under weight.** Flat under a pile is how a crisp strike becomes a flat one.

Glassine is fine for weeks or months. It is not the system — it has no insertion order, so the moment you can see duplicates piling up from one office, you have outgrown it. What replaces it is a divided box, not a binder; see Station 4.

## 4. Soaking — read this before you soak anything

**Standing instruction while the collection is on paper: nothing gets soaked yet.**

Not a rule about technique, a rule about sequence. Soaking is irreversible, and every fact that decides whether a given item should be soaked — the cancel type, whether the strike runs onto the paper, whether a second marking is present, what tier it lands in — comes out of *reading* it. Read first, log, photograph, then decide. Deferring an irreversible decision costs nothing; taking it early costs the item.

In practice that means the backlog stays on paper for as long as entry takes, which is fine. On-paper is a safe resting state. A soaked stamp whose context is gone is not recoverable by any amount of later work.

When you do start soaking, four rules, in order of how much they will cost you if ignored.

**1. If the strike runs off the stamp onto the envelope, do not soak it. Ever.** The part of the cancel on the paper is part of the cancel. Soaking destroys the inscription, the date, or the whole context, and it is not recoverable. Cut generously on piece — at least 5 mm of paper all round — and file it as `on-piece`. This applies absolutely to anything with a second marking (instructional, registered, postage due), any TPO, FPO or paquebot inscription, any skeleton, and every high-value Machin.

**2. Photograph first.** Every item, before water. The photograph is the only version of the cancel that survives a soaking error.

**3. Cool water, never hot.** Phosphor bands on Machins are damaged by heat, and once they are gone so is your ability to identify the printing. Cool water, patience, separate changes of water.

**4. Soak colours separately.** Several GB inks of this period are fugitive and will bleed into a bath and stain everything in it — the magentas and reds in particular. Soak reds alone, in their own water, and watch them. If the water tints, pull everything immediately.

Dry face-up between clean blotting paper under moderate weight. Never on newsprint.

## 5. The coding system

Two codes. One identifies the item forever; the other says where the object currently sits. Keep them separate — an item can be re-filed, but it is never re-numbered.

### 5.1 Item id

```
MC-00147
│  └───── 5 digits, zero-padded, sequential by entry order
└──────── series prefix
```

- **`MC`** = Machin Cancel. Fixed. If you ever start a second series — Wildings, regionals, a Scotland run — it gets its own prefix (`WC-`, `RG-`) so the sequences can never collide or be confused in a search.
- **Five digits**, not four. 9,999 is a plausible ceiling for an obsessive kiloware project and running out means either renumbering or an ugly overflow convention. 99,999 costs nothing now.
- **Sequential by entry order, not by anything else.** Not by county, not by date, not by tier. Any meaningful numbering eventually needs re-numbering when the meaning changes; a dumb sequence never does.
- **Never reused. Never renumbered.** Including for a row you later decide was a misidentification — correct the resolved fields, keep the id.
- **Zero-padded**, so ids sort correctly as text everywhere: the CSV, the front end, `ls`, your card box.

**What you actually write in pencil is the five digits alone — `00147`.** The `MC-` prefix lives in the data, where it disambiguates; on the item it is three wasted characters in soft graphite. Fixed width, leading zeros kept, so there is never a question where the number starts and stops.

### 5.2 Location code

Four segments for ordinary material:

```
ENG-LAN-M-04
│   │   │ └── card number within that divider, 2 digits
│   │   └──── divider: postcode area (for London, the postal district)
│   └──────── county: Chapman code
└──────────── region
```

**Region:** `ENG` `SCT` `WLS` `NIR` `CHI` (Channel Islands) `IOM` `BFP` `SHP` (ship).

**County: Chapman codes.** These are the established standard abbreviations for the historic British counties, already used throughout genealogy and local-history work. Using them rather than inventing a scheme means your filing matches reference literature, indexes and other people's finding aids with no translation step. The full set — 43 English, 13 Welsh, 33 Scottish, the six of Northern Ireland, and the islands — is in `data/counties.csv`, which the validator checks segment 2 against. The English counties, which carry the bulk:

| | | | | | |
|---|---|---|---|---|---|
| BDF Bedfordshire | BRK Berkshire | BKM Buckinghamshire | CAM Cambridgeshire | CHS Cheshire | CON Cornwall |
| CUL Cumberland | DBY Derbyshire | DEV Devon | DOR Dorset | DUR Durham | ERY Yorks East Riding |
| ESS Essex | GLS Gloucestershire | HAM Hampshire | HEF Herefordshire | HRT Hertfordshire | HUN Huntingdonshire |
| IOW Isle of Wight | KEN Kent | LAN Lancashire | LEI Leicestershire | LIN Lincolnshire | MDX Middlesex |
| NBL Northumberland | NFK Norfolk | NRY Yorks North Riding | NTH Northamptonshire | NTT Nottinghamshire | OXF Oxfordshire |
| RUT Rutland | SAL Shropshire | SFK Suffolk | SOM Somerset | SRY Surrey | SSX Sussex |
| STS Staffordshire | WAR Warwickshire | WES Westmorland | WIL Wiltshire | WOR Worcestershire | WRY Yorks West Riding |

Outside England the same codes apply — `ARL` Argyllshire, `GLA` Glamorgan, `ANT` Antrim, and so on. Every Machin cancel is in scope whatever the region, so these are working codes, not placeholders.

Departures from Chapman, all flagged so you know they are departures:

- **`LDN` for the London postal districts.** Chapman's `LND` means the City of London specifically. The GB postal districts cut across London, Middlesex, Surrey, Kent and Essex, so they cannot sit under any one Chapman county. `LDN` is a pseudo-county for the eight districts, spelled differently from `LND` on purpose so the two are never mistaken for each other in a sort.
- **`JSY` `GSY` `ALD` `SRK` for the Channel Islands individually.** Chapman has one code for the islands collectively, which is no use as a divider.
- **Soke of Peterborough folds into `NTH`, Isles of Scilly into `CON`.** Chapman has no separate code for either. The distinction survives in the ledger's `county` field; it does not need its own binder.

**Divider:** the postcode area, straight from `postcode_area` — `M`, `BL`, `WRY`'s `LS`, and so on. Postcode areas are short, nationally unique, already recorded in the ledger, and map closely to the head post offices of this period, so they need no second lookup table. For London, the postal district: `ENG-LDN-SW-02`.

**Card number:** two digits, sequential within that divider. Cards get added, never renumbered.

### 5.3 The two special prefixes

Some material is deliberately not filed by geography. Those codes have their own shape so they are unmistakable at a glance:

| Code | Means |
|---|---|
| `UNK-03` | Unknown binder, card 3. Office not resolved. |
| `BFP-02` | Forces mail box, card 2. An FPO or BFPO strike has no county to file under. |
| `SHP-01` | Ship mail box, card 1. Same reason. |
| `SIG-00147` | Significant-items card box. **The number is the item's own id**, not a separate sequence — one card, one item, same number, nothing to keep in step. |

A `SIG-` item still has its county and office in the ledger, so it still appears in every geographic count in the front end. The location code describes where the physical object is, not what it is.

### 5.4 Worked examples

| Code | Reads as |
|---|---|
| `ENG-LAN-M-04` | England / Lancashire / M divider / card 4 |
| `ENG-WRY-LS-01` | England / Yorkshire West Riding / Leeds area / card 1 |
| `ENG-LDN-EC-07` | England / London postal districts / EC / card 7 |
| `ENG-CON-TR-02` | England / Cornwall / Truro area / card 2 — where the Scillies live |
| `UNK-03` | Unknown binder, card 3 |
| `SIG-00147` | Significant card box, the card for item MC-00147 |

## 6. Marking items

**Short answer: yes on a piece, in pencil, on the back, with conditions. Never on a cover, never on a tier 2–3 item, never on a stamp.**

### What to use

**2B, dressed to a chisel rather than a point.** Both halves matter and for the same reason: embossing is the main failure mode on thin envelope stock, and both choices reduce the pressure needed for a readable line. A chisel edge spreads the contact area; soft graphite marks legibly at lower force. HB with a point is the worse combination of the two.

Dress the chisel on a sanding block or scrap paper. Do not re-sharpen it to a point.

Never ink, ballpoint, marker, or an adhesive label. Ink bleeds into paper fibres, and adhesive and plasticiser migrate into paper and gum.

### Where to put it

- A corner of the piece, **well away from the stamp's footprint.** Writing pressure travels through paper, so marking directly behind a stamp can emboss it, and graphite on thin stock reads through from the front.
- Never across a backstamp, a seal, a flap, manuscript, or any marking. If the back of the piece is mostly marking, leave it unmarked and number the holder.
- Test the pressure on an offcut of similar weight before marking anything on lightweight or airmail paper. If it shows through, do not.

### What you are accepting

**2B offsets.** Graphite transfers to whatever sits against that face under weight in a binder. Two mitigations, both cheap:

- Interleave with glassine so a marked back never sits directly against another item's stamp face.
- Do not burnish it. Write it once, do not go over it, and do not try to clean up a smudge with an eraser.

**It is semi-permanent, not reversible.** Erasing abrades the paper surface and graphite sinks into soft fibres. On fifty-year-old envelope paper you will not get it fully out. Assume the mark stays.

**2B will not take on coated or glossy stock** and smears there instead. Rare in 1967–2002 envelope paper, but if a piece feels slick, leave it unmarked.

### Where the id goes, by case

| Format / tier | Where the id is written |
|---|---|
| `on-piece`, tier 0–1 | 2B chisel pencil, back of the piece, corner away from the stamp |
| `off-paper`, tier 0–1 | The stockcard. Never the stamp. |
| `on-cover`, any tier | Holder only. Never the cover. |
| Anything tier 2–3 | Holder only — the 102 card, as `SIG-<id>` |

That last row is the whole point of giving significant items their own card box: the card carries the identity, so the item carries nothing.

## 7. Materials

Cheap storage destroys collections slowly enough that you do not notice until it is done.

- **Acid-free and lignin-free** stockcards, dividers, and interleaving. Anything else yellows and transfers acid into the paper.
- **No PVC.** PVC mounts and sleeves off-gas plasticiser, which migrates into gum and ink and eventually makes stamps stick to the mount permanently. If a sleeve smells of anything, it is PVC. Polyester (Mylar/Melinex) or polypropylene only.
- **Glassine, not polythene, for long-term bulk.** Glassine breathes; polythene traps moisture against the paper. It also solves the 2B offset problem in §6.
- **Below 50% relative humidity**, stable. A cheap hygrometer in the storage area costs nothing and tells you when you have a problem. Silica gel sachets in closed boxes, refreshed.
- **No sunlight, ever.** Machin shades fade, and a faded stamp is worth nothing and misidentified forever.
- **Store binders upright**, not stacked flat. Flat stacking puts the weight of the stack on the stamps in the lower binders.
- **Basement caution.** Damp is the one failure mode that ruins everything at once. If storage is below grade: hygrometer first, and keep boxes off the floor.

## 8. Session discipline

Four habits that keep the ledger and the physical collection in step. If they drift apart, the collection is still a collection but the ledger is fiction.

1. **Log before filing.** An item gets its id and its row before it goes into a binder. Never the reverse — unlogged items in storage are invisible, and will be re-read, re-numbered and double-counted.
2. **Pencil goes on paper or card, never on a stamp.** §6 for the rest.
3. **Validate and commit at the end of every session.** `python3 tools/validate.py`, then commit. A session's work that is not committed is a session's work you will redo.
4. **Unknown stays unknown.** When the reading is ambiguous, the resolved field stays blank and the item goes in the `unknown` binder. It will come back to you — the Triage view exists precisely so that it can.

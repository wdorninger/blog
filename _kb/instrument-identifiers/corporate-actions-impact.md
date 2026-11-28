---
title: "Identifier changes during corporate actions"
section: instrument-identifiers
group: Lifecycle
order: 90
summary: Event-by-identifier matrix of what happens to ISIN, CUSIP, SEDOL, FIGI, tickers, RIC and PermID on name changes, splits, mergers, spin-offs, redomiciles and more, and how to model it in a security master.
updated: 2026-11-28
tags: [corporate-actions, security-master, data-model, identifiers]
related: [instrument-identifiers/overview, corporate-actions/mt564, instrument-identifiers/isin, instrument-identifiers/figi, instrument-identifiers/cusip-cins]
---

Identifier changes are the most common cause of broken positions, missing prices and failed reconciliations
in reference data. The table below shows the **typical** behaviour. Market practice and vendor rules vary,
so always confirm against the corporate-action announcement (for example an
[MT564]({{ site.baseurl }}{% link _kb/corporate-actions/mt564.md %}) with the old and new identifiers) and the vendor's change file.

## Matrix

Key: **=** unchanged · **New** = new identifier for the continuing security · **Retired** = the old
identifier ends and nothing replaces it for this holder · **(new line)** = a temporary or additional line ·
**~** = depends on market or vendor

| Event | ISIN | CUSIP | SEDOL | Share class FIGI | Composite FIGI | Venue FIGI | Exchange ticker | Bloomberg ticker | RIC | Quote PermID |
|---|---|---|---|---|---|---|---|---|---|---|
| Ticker change only | = | = | = | = | = | = | **New** | **New** | **New** (old → `^`) | = |
| Name change | = (US/CA: **New**) | **New** (usually) | = | = | = | = | ~ | ~ | ~ | = |
| Forward split | = | = (usually) | = | = | = | = | = | = | = | = |
| Reverse split / consolidation | ~ (US: **New**) | **New** | ~ | ~ | ~ | ~ | ~ (sometimes a temporary suffix) | ~ | ~ | ~ |
| Redenomination / nominal change | ~ often **New** | ~ | ~ | ~ | ~ | ~ | = | = | = | = |
| Redomicile / new holding company | **New** (prefix changes) | **New** | **New** | **New** | **New** | **New** | usually = | usually = | ~ | ~ |
| Move to another exchange (same country) | = | = | = (usually) | = | = | **New** | ~ | Exchange code changes (`UN` → `UW`) | **New** suffix (`.N` → `.O`) | **New** |
| Additional listing in another country | = | = | **New** | = | **New** | **New** | **New** | **New** | **New** | **New** |
| Merger: target absorbed | Retired | Retired | Retired | Retired | Retired | Retired | Retired (later recycled) | Inactive | Retired `^` | Inactive |
| Merger: acquirer | = | = | = | = | = | = | = | = | = | = |
| Merger of equals: new company | **New** for all identifiers on the new company. All old ones retired | | | | | | | | | |
| Spin-off: new company | **New** | **New** | **New** | **New** | **New** | **New** | **New** | **New** | **New** | **New** |
| Spin-off: parent | = | = | = | = | = | = | = | = | = | = |
| Rights issue | (new line) nil-paid / fully-paid | (new line) | (new line) | (new line) | (new line) | (new line) | (new line) | (new line) | (new line) | (new line) |
| Share class conversion / unification | Converted class retired | Retired | Retired | Retired | Retired | Retired | Retired | Retired | Retired | Retired |
| Delisting (company continues) | = | = | Listing SEDOL inactive | = | Inactive | Inactive | Freed (recycled) | Inactive | Retired `^` | Inactive |
| Bankruptcy, moved to OTC (US) | = | = | ~ | = | = | **New** venue | **New** (e.g. `Q` suffix) | **New** | **New** | **New** |
| Bond: fungible tap | = | = | = | = | n/a | n/a | n/a | n/a | n/a | n/a |
| Bond: non-fungible tap | (new line) until fungible | (new line) | (new line) | | | | | | | |

## Design rules for a security master

1. **Own surrogate keys** for issuer, instrument and listing. Public identifiers are attributes.
2. **Effective-dated cross-references.** Every identifier gets a `valid_from` and `valid_to`, and lookups
   are always "as of" a date.
3. **Never delete or overwrite** an identifier. Close it (`valid_to`) and add the new one.
4. **Link old and new instruments** through the corporate-action event (`predecessor` / `successor`, with
   the event ID and ratio), so you can chain positions and price history across the change.
5. **Allow duplicates over time.** Tickers and RICs are reused, so uniqueness is only guaranteed for
   `(id_type, id_value, point in time)`.
6. **Expect the old identifier for months.** Custodians, brokers and fund administrators keep sending trades,
   positions and claims with the old ISIN or CUSIP. Resolve them by date.

### Sample model

```sql
CREATE TABLE instrument (
    instrument_id   BIGINT PRIMARY KEY,
    issuer_id       BIGINT,                 -- -> issuer (with LEI)
    instrument_type TEXT,                   -- or CFI
    status          TEXT
);

CREATE TABLE listing (
    listing_id      BIGINT PRIMARY KEY,
    instrument_id   BIGINT REFERENCES instrument,
    mic             CHAR(4),
    currency        CHAR(3),
    valid_from      DATE NOT NULL,
    valid_to        DATE                    -- NULL = open
);

CREATE TABLE identifier_xref (
    id_type         TEXT NOT NULL,          -- ISIN, CUSIP, SEDOL, FIGI, FIGI_COMPOSITE, FIGI_SHARE_CLASS, TICKER, RIC, PERMID_QUOTE ...
    id_value        TEXT NOT NULL,
    level           TEXT NOT NULL,          -- INSTRUMENT | COMPOSITE | LISTING
    instrument_id   BIGINT REFERENCES instrument,
    listing_id      BIGINT REFERENCES listing,
    source          TEXT NOT NULL,          -- vendor / NNA
    valid_from      DATE NOT NULL,
    valid_to        DATE,
    ca_event_id     BIGINT,                 -- event that opened or closed this row
    PRIMARY KEY (id_type, id_value, valid_from)
);

CREATE TABLE instrument_lineage (
    predecessor_id  BIGINT REFERENCES instrument,
    successor_id    BIGINT REFERENCES instrument,
    ca_event_id     BIGINT,
    event_type      TEXT,                   -- MRGR, SOFF, CONV, REDO ...
    ratio_old       NUMERIC,
    ratio_new       NUMERIC,
    effective_date  DATE
);

-- point-in-time lookup
SELECT instrument_id
  FROM identifier_xref
 WHERE id_type = 'ISIN' AND id_value = :isin
   AND valid_from <= :as_of AND (valid_to IS NULL OR valid_to > :as_of);
```

<div class="notice info"><b>Event type codes</b> such as <code>MRGR</code>, <code>SOFF</code>, <code>SPLF</code>,
<code>SPLR</code>, <code>CHAN</code> (change of name or other) and <code>EXOF</code> come from the ISO 15022/20022
corporate-action event list. Use them in the lineage table so it lines up with incoming CA messages.</div>

## Sources

ISO 15022 / 20022 corporate action event types (SMPG market practice) · CUSIP Global Services · ANNA ·
OpenFIGI · LSEG RIC rules · exchange notices.

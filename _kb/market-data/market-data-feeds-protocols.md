---
title: "Market data feeds, protocols and tick storage"
section: market-data
group: Feeds
order: 50
summary: Direct vs consolidated vs vendor feeds (US SIPs and OPRA, the EU consolidated tapes for bonds and equities), the main protocols (FIX, FAST, ITCH, SBE / CME MDP 3.0, T7 EOBI), latency and normalisation, and how tick and end-of-day data are stored (kdb+, Parquet, DuckDB).
updated: 2026-11-29
tags: [market-data, feeds, protocols, fix, itch, consolidated-tape, tick-data]
related: [market-data/level-1-vs-level-2, market-data/market-data-licensing, market-data/timezones-dst, market-data/market-data-quality, regulatory/us-equity-market-structure-rules]
---

Market data reaches a firm in three ways: **directly** from each venue, through a **consolidated** feed that
merges venues, or through a **vendor** that normalises everything. The choice trades latency and depth
against cost and effort.

## Feed types

| Type | Examples | Pros | Cons |
|---|---|---|---|
| **Direct (proprietary) feeds** | Nasdaq TotalView-ITCH, NYSE Integrated (Pillar), CME MDP 3.0, Eurex / Xetra EOBI, LSE MITCH | Lowest latency, full depth (Level 2/3) | One per venue, own protocol, colocation, high fees |
| **Consolidated (public) feeds** | US **SIPs**: CTA (NYSE-listed and others) and UTP (Nasdaq-listed). **OPRA** for US options. EU **consolidated tapes** | One feed for a whole market, best bid/offer across venues, regulatory reference | Slower, top of book only (mostly) |
| **Vendor feeds** | Bloomberg B-PIPE, LSEG Real-Time (RTO / Elektron), ICE Consolidated Feed, FactSet | Normalised symbology and fields across all asset classes | Vendor latency, vendor licences on top of exchange fees |
| **End-of-day / files** | Vendor EOD files, exchange settlement files, FTP / SFTP / cloud delivery | Simple, cheap | Not real time |

### EU consolidated tapes

The 2024 MiFIR review creates single **consolidated tape providers (CTPs)** per asset class, selected by ESMA:

* **Bonds:** Ediphy (**fairCT**), selected in July 2025.
* **Shares and ETFs:** **EuroCTP**, selected in December 2025.
* **OTC derivatives:** selection launched in January 2026.

Authorisation and go-live follow the selection. Check ESMA's CTP page for the current status.

## Protocols

| Protocol | Use |
|---|---|
| **FIX** (tag=value) | Order routing, executions and some market data. Ubiquitous between firms. Maintained by FIX Trading Community |
| **FAST** | Compressed FIX for market data (older exchange feeds) |
| **SBE** (Simple Binary Encoding) | Binary encoding from FIX Trading Community. Used by **CME MDP 3.0** and others |
| **ITCH / OUCH** | Nasdaq's binary market data (ITCH) and order entry (OUCH) protocols, copied by many venues |
| **Exchange-specific binary** | Deutsche Börse T7 (EOBI / EMDI), NYSE Pillar, LSEG Millennium (MITCH) |
| **Vendor APIs** | Bloomberg BLPAPI, LSEG RTSDK, ICE APIs |
| **Multicast + recovery** | Most direct feeds use UDP multicast with A/B lines and separate snapshot / retransmission channels |

## Normalisation

A feed handler turns each venue's messages into one internal model:

* **Symbology:** map venue symbols to internal IDs (ISIN + MIC, FIGI). See
  [tickers and symbols]({{ site.baseurl }}{% link _kb/instrument-identifiers/tickers-symbols.md %}).
* **Prices and sizes:** price multipliers, tick sizes, lot sizes per venue.
* **Timestamps:** venue time, receive time and processing time, all in **UTC** with nanosecond precision
  where available (MiFID RTS 25 clock-sync rules). See [time zones]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).
* **Conditions:** trade flags (auction, off-book, cancel, correction), market states (pre-open, auction,
  continuous, halt).
* **Gap detection:** sequence numbers, recovery from snapshots.

## Storing tick and end-of-day data

| Technology | Fit |
|---|---|
| **kdb+ / q** (KX) | The long-standing standard for tick data in banks and funds. Columnar, in-memory plus on-disk partitions |
| **OneTick, Vertica, ClickHouse, TimescaleDB, QuestDB** | Commercial and open-source time-series alternatives |
| **Parquet / Arrow files** on object storage, queried with **DuckDB**, Spark, Polars | Cheap, open, good for research and history. Partition by date and venue |
| **Relational database** (Postgres) | End-of-day prices, reference data and curves, not raw ticks |

Practical rules: keep the **raw** messages (for audit and replay) as well as normalised data, partition by
**date**, store timestamps as UTC integers (ns since epoch), and keep corrections and cancellations rather
than overwriting.

## Sources

[FIX Trading Community: standards](https://www.fixtrading.org/standards/) ·
[Nasdaq TotalView-ITCH specification](https://www.nasdaqtrader.com/Trader.aspx?id=Totalview2) ·
[CME MDP 3.0](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/MDP+3.0+-+Market+Data) ·
[CTA plan](https://www.ctaplan.com/) · [UTP plan](https://www.utpplan.com/) · [OPRA](https://www.opraplan.com/) ·
[ESMA: consolidated tape providers](https://www.esma.europa.eu/esmas-activities/markets-and-infrastructure/consolidated-tape-providers) ·
[DuckDB](https://duckdb.org/).

---
title: "Level 1, Level 2 and Level 3 market data"
section: market-data
group: Concepts
order: 10
summary: Top of book vs depth of book vs full order-by-order data — what each level contains and when you need it.
updated: 2026-11-28
tags: [market-data, order-book, level-2]
related: [market-data/market-data-licensing, market-data/market-data-feeds-protocols]
---

Market data is described in **levels**, by how much of the order book is visible.

| Level | Also called | Contents | Typical use |
|---|---|---|---|
| **Level 1** | Top of book, BBO | Best bid and ask (price and size), last trade, volume, open/high/low/close | Valuations, end-of-day pricing, watch lists |
| **Level 2** | Depth of book, market by price (MBP) | Total size at each of the best *n* price levels on both sides | Liquidity analysis, execution, trading screens |
| **Level 3** | Market by order (MBO), full depth | Every individual order: add, modify, cancel, execute | Market making, queue position, microstructure research |

## Notes

* Level 2 depth is usually sold by number of levels (for example 5, 10 or the full book), per venue.
* A *consolidated* view (such as a European consolidated tape or US NBBO) combines Level 1 across venues.
  Depth is normally per venue.
* Each level costs more, needs more bandwidth and has different exchange licensing (display vs
  non-display use).

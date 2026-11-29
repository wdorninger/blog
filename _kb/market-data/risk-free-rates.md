---
title: "Risk-free rates (RFRs) worldwide"
section: market-data
group: Interest rates
order: 40
summary: The overnight risk-free reference rates that replaced LIBOR (SOFR, €STR, SONIA, TONA, SARON, CORRA, AONIA and 25+ others), with administrator, secured or unsecured, publication time, history start, term rates, and links to the official pages and historical data.
updated: 2026-11-28
tags: [rfr, sofr, sonia, estr, tona, saron, libor-transition, interest-rates, historical-data]
related: [market-data/fixings-benchmarks, fx/currency-conventions, fx/fx-forward-points-outrights, regulatory/bcbs-239, market-data/yield-curve-construction, market-data/credit-inflation-curves]
---

**Risk-free rates** (RFRs, also called *overnight index rates*) are overnight interest-rate benchmarks based on
actual transactions. They replaced the panel-based **IBORs** (LIBOR and others) as the reference rate for
derivatives, loans and floating-rate notes after 2021–2023. They feed discount curves (OIS discounting),
FX forward points, floating-rate cash flows and ISDA fallbacks.

<div class="notice warn"><b>Verify before use.</b> Administrators, methodologies and URLs change. This table
reflects the situation as of 2026. Always take values from the administrator's official publication, and
treat third-party copies (FRED, vendors) as secondary.</div>

## Characteristics that matter

| Characteristic | Why it matters |
|---|---|
| **Secured vs unsecured** | Secured rates (repo: SOFR, SARON, CORRA) have no bank credit risk and can spike at quarter-ends. Unsecured rates (SONIA, €STR, TONA) reflect bank funding |
| **Transaction based** | Volume-weighted median or mean of actual trades. Volumes are published with the rate |
| **Publication lag** | Most are published the **next business day** for the previous day (SOFR, €STR, SONIA), so cash flows use "compounding in arrears" with a lookback, lockout or payment delay |
| **Overnight only** | Term structure comes from OIS swaps or from separate **term RFRs** (Term SOFR, TORF, Term SONIA) |
| **Compounded averages / indices** | Several administrators publish compounded averages (30, 90, 180 days) and an index, which simplify calculations (SOFR Averages and Index, SONIA Compounded Index, €STR compounded averages) |
| **Calendar and day count** | Each RFR follows its currency's calendar and money-market day count. See [currency conventions]({{ site.baseurl }}{% link _kb/fx/currency-conventions.md %}) |
| **Revisions** | Some administrators can republish a rate on the same day if errors exceed a threshold. Store versions |

## G10 currencies

| Currency | RFR | Administrator | Type | Published | History from | Official page / data |
|---|---|---|---|---|---|---|
| USD | **SOFR** (Secured Overnight Financing Rate) | Federal Reserve Bank of New York | Secured (Treasury repo) | ~08:00 New York, next business day | April 2018 (indicative history from 2014) | [newyorkfed.org: SOFR](https://www.newyorkfed.org/markets/reference-rates/sofr) · [NY Fed Markets Data API](https://markets.newyorkfed.org/static/docs/markets-api.html) · [FRED: SOFR](https://fred.stlouisfed.org/series/SOFR) |
| USD | EFFR, OBFR (fed funds, overnight bank funding) | NY Fed | Unsecured | Next business day | 1954 (fed funds) | [newyorkfed.org: EFFR](https://www.newyorkfed.org/markets/reference-rates/effr) · [FRED: EFFR](https://fred.stlouisfed.org/series/EFFR) |
| EUR | **€STR** (euro short-term rate) | European Central Bank | Unsecured (borrowing by banks) | 08:00 CET, next TARGET2 day | 2 October 2019 (pre-€STR from March 2017) | [ecb.europa.eu: €STR](https://www.ecb.europa.eu/stats/financial_markets_and_interest_rates/euro_short-term_rate/html/index.en.html) · [ECB Data Portal](https://data.ecb.europa.eu/) |
| EUR | EURIBOR (term, 1W–12M) | EMMI | Hybrid panel methodology | 11:00 CET | 1999 | [emmi-benchmarks.eu](https://www.emmi-benchmarks.eu/) |
| GBP | **SONIA** (Sterling Overnight Index Average) | Bank of England | Unsecured | 09:00 London, next business day | 1997 (reformed methodology from April 2018) | [bankofengland.co.uk: SONIA](https://www.bankofengland.co.uk/markets/sonia-benchmark) · [BoE database (series IUDSOIA)](https://www.bankofengland.co.uk/boeapps/database/) |
| JPY | **TONA** (Tokyo Overnight Average Rate, also "TONAR", the uncollateralised overnight call rate) | Bank of Japan | Unsecured (call market) | Next business day (preliminary the same evening) | 1985 | [boj.or.jp: call rates](https://www.boj.or.jp/en/statistics/market/short/mutan/index.htm) · [BoJ Time-Series Data Search](https://www.stat-search.boj.or.jp/index_en.html) |
| CHF | **SARON** (Swiss Average Rate Overnight) | SIX Index AG | Secured (CHF repo) | Real-time. Closing fixing ~18:00 Zurich | 2009 (history from 1999 back-calculated) | [six-group.com: indices (SARON)](https://www.six-group.com/en/market-data/indices.html) · [SNB data portal](https://data.snb.ch/en) |
| CAD | **CORRA** (Canadian Overnight Repo Rate Average) | Bank of Canada | Secured (GoC repo) | ~09:00 Toronto, next business day | 1997 (enhanced methodology from June 2020) | [bankofcanada.ca: CORRA](https://www.bankofcanada.ca/rates/interest-rates/corra/) · [BoC Valet API](https://www.bankofcanada.ca/valet/docs) |
| AUD | **AONIA** (RBA Interbank Overnight Cash Rate) | Reserve Bank of Australia (calculated), ASX (benchmark) | Unsecured | ~18:00 Sydney, same day | 1998 | [rba.gov.au: cash rate](https://www.rba.gov.au/statistics/cash-rate/) · [RBA table F1](https://www.rba.gov.au/statistics/tables/) |
| NZD | Official cash rate (OCR) / overnight interbank rate. BKBM continues as the term benchmark | Reserve Bank of New Zealand / NZFMA | Unsecured | Daily | 1999 (OCR) | [rbnz.govt.nz: wholesale rates](https://www.rbnz.govt.nz/statistics/series/exchange-and-interest-rates) · [nzfma.org (BKBM)](https://www.nzfma.org/) |
| SEK | **SWESTR** (Swedish krona short-term rate) | Sveriges Riksbank | Unsecured | 11:00 Stockholm, next business day | September 2021 (test series from 2020) | [riksbank.se: SWESTR](https://www.riksbank.se/en-gb/statistics/swestr/) · [Riksbank API](https://developer.api.riksbank.se/) |
| NOK | **NOWA** (Norwegian Overnight Weighted Average) | Norges Bank | Unsecured | 12:00 Oslo, next business day | 2011 (Norges Bank administrator since 2020) | [norges-bank.no: statistics (NOWA)](https://www.norges-bank.no/en/topics/Statistics/) |
| DKK | **DESTR** (Denmark short-term rate) | Danmarks Nationalbank | Unsecured | Next business day | 2022 (indicative history earlier) | [nationalbanken.dk: DESTR](https://www.nationalbanken.dk/en) · [Statbank Denmark](https://www.statbank.dk/) |

## Other developed and Asian markets

| Currency | RFR | Administrator | Type | Official page / data |
|---|---|---|---|---|
| HKD | **HONIA** (HKD Overnight Index Average) | Treasury Markets Association (TMA) | Unsecured | [tma.org.hk](https://www.tma.org.hk/en_market_info.aspx) · [HKMA](https://www.hkma.gov.hk/eng/data-publications-and-research/data-and-statistics/) |
| SGD | **SORA** (Singapore Overnight Rate Average) | Monetary Authority of Singapore | Unsecured | [mas.gov.sg: SORA](https://www.mas.gov.sg/monetary-policy/sora) · [MAS API](https://eservices.mas.gov.sg/statistics/) |
| KRW | **KOFR** (Korea Overnight Financing Repo Rate) | Korea Securities Depository (KSD) | Secured | [ksd.or.kr](https://www.ksd.or.kr/en/) · [Bank of Korea ECOS](https://ecos.bok.or.kr/) |
| ILS | **SHIR** (Shekel Overnight Interest Rate) | Bank of Israel | Unsecured | [boi.org.il](https://www.boi.org.il/en/) |
| THB | **THOR** (Thai Overnight Repurchase Rate) | Bank of Thailand | Secured | [bot.or.th](https://www.bot.or.th/en/statistics.html) |
| MYR | **MYOR** (Malaysia Overnight Rate) | Bank Negara Malaysia | Unsecured | [bnm.gov.my](https://www.bnm.gov.my/) |
| IDR | **IndONIA** (Indonesia Overnight Index Average) | Bank Indonesia | Unsecured | [bi.go.id](https://www.bi.go.id/en/) |
| INR | **MIBOR** (overnight, FBIL) | Financial Benchmarks India (FBIL) | Unsecured (call money) | [fbil.org.in](https://www.fbil.org.in/) · [RBI DBIE](https://data.rbi.org.in/) |
| CNY | No official RFR. **DR001 / FR007** (repo) and **SHIBOR** are the market references | CFETS / NIFC | Secured repo (DR, FR) / panel (SHIBOR) | [chinamoney.com.cn](https://www.chinamoney.com.cn/english/) · [shibor.org](https://www.shibor.org/) |
| TWD | Taiwan overnight call rate (TAIBOR for term) | Central Bank of the Republic of China (Taiwan) / Taipei Forex | Unsecured | [cbc.gov.tw](https://www.cbc.gov.tw/en/) |
| PHP | Overnight RRP rate (policy) / BVAL reference rates | Bangko Sentral ng Pilipinas | | [bsp.gov.ph](https://www.bsp.gov.ph/) |

## Europe (non-euro), Middle East, Africa

| Currency | RFR | Administrator | Type | Official page / data |
|---|---|---|---|---|
| PLN | **WIRON** (being replaced by **POLSTR** as part of the WIBOR reform; check the current status) | GPW Benchmark | Unsecured | [gpwbenchmark.pl](https://gpwbenchmark.pl/en) |
| CZK | **CZEONIA** | Czech National Bank | Unsecured | [cnb.cz](https://www.cnb.cz/en/) |
| HUF | **HUFONIA** | Magyar Nemzeti Bank | Unsecured | [mnb.hu](https://www.mnb.hu/en) |
| RON | ROBOR (term, panel) / overnight ROBOR | National Bank of Romania | Panel | [bnr.ro](https://www.bnr.ro/Home.aspx) |
| TRY | **TLREF** (Turkish Lira Overnight Reference Rate) | Borsa İstanbul | Secured repo market | [borsaistanbul.com](https://www.borsaistanbul.com/en/) |
| RUB | **RUONIA** | Bank of Russia | Unsecured | [cbr.ru](https://www.cbr.ru/eng/hd_base/ruonia/) |
| KZT | **TONIA** | Kazakhstan Stock Exchange (KASE) | Secured repo | [kase.kz](https://kase.kz/en/) |
| UAH | **UONIA** | National Bank of Ukraine | Unsecured | [bank.gov.ua](https://bank.gov.ua/en/) |
| ZAR | **ZARONIA** (South African Rand Overnight Index Average) | South African Reserve Bank | Unsecured | [resbank.co.za](https://www.resbank.co.za/en/home) |
| SAR | SAIBOR (term, panel) | Saudi Central Bank (SAMA) | Panel | [sama.gov.sa](https://www.sama.gov.sa/en-US/) |
| AED | EIBOR (term) | Central Bank of the UAE | Panel | [centralbank.ae](https://www.centralbank.ae/en/) |

## Americas (ex US/Canada)

| Currency | RFR | Administrator | Type | Official page / data |
|---|---|---|---|---|
| MXN | **TIIE de Fondeo** (overnight funding TIIE); term TIIE 28d being phased out | Banco de México | Secured | [banxico.org.mx](https://www.banxico.org.mx/) · [Banxico SIE API](https://www.banxico.org.mx/SieAPIRest/) |
| BRL | **CDI** (interbank deposit rate) / **SELIC** (repo) | B3 (CDI) / Banco Central do Brasil (SELIC) | CDI unsecured, SELIC secured | [b3.com.br](https://www.b3.com.br/en_us/) · [BCB SGS series](https://www3.bcb.gov.br/sgspub/) |
| CLP | Índice Cámara Promedio (ICP) / TPM | Asociación de Bancos / Banco Central de Chile | Unsecured | [bcentral.cl](https://www.bcentral.cl/en/) |
| COP | **IBR** overnight (Indicador Bancario de Referencia) | Banco de la República | Panel / transaction | [banrep.gov.co](https://www.banrep.gov.co/en) |

## Term rates, averages and fallbacks

| Item | Examples |
|---|---|
| **Forward-looking term rates** | CME **Term SOFR** (1M, 3M, 6M, 12M) · ICE **Term SONIA** · QUICK **TORF** (Tokyo Term Risk-Free Rate) · **Term CORRA** (CanDeal / TMX) · EURIBOR continues as the EUR term rate |
| **Published averages and indices** | SOFR Averages (30/90/180-day) and SOFR Index · SONIA Compounded Index · €STR compounded averages and index · SORA compounded averages and index |
| **ISDA IBOR fallbacks** | Bloomberg (as ISDA's vendor) publishes **compounded-in-arrears RFR + fixed spread adjustment**. The spreads were fixed on 5 March 2021, for example USD LIBOR 1M **11.448 bp**, 3M **26.161 bp**, 6M **42.826 bp** |

## Getting historical rates

* **Primary:** the administrator's own download or API (NY Fed Markets API, ECB Data Portal, BoE database,
  BoJ time-series search, BoC Valet, RBA tables, Riksbank and Norges Bank APIs, SNB data portal, Banxico SIE,
  BCB SGS, RBI DBIE). They are free, and often include volumes and percentiles.
* **Aggregators:** [FRED](https://fred.stlouisfed.org/) (SOFR, EFFR and many international series),
  the [BIS Data Portal](https://data.bis.org/) (policy rates for 40+ central banks), and vendors (Bloomberg,
  LSEG, ICE).
* **Before the RFR existed:** use the administrator's **back-calculated or indicative** series (pre-€STR,
  indicative SOFR from 2014, SARON back to 1999), or the predecessor rate (EONIA until 3 January 2022, which
  was €STR + 8.5 bp from October 2019; old-methodology SONIA). Label them clearly as different series.
* Store **rate, publication date, value (effective) date, volume, version and source** for each observation.
  The publication date is usually the next business day after the effective date.

## Sources

Administrators' pages linked above · FSB reports on benchmark reform ·
[ISDA IBOR fallbacks](https://www.isda.org/2021/03/05/isda-statement-on-uk-fca-libor-announcement/) ·
Bloomberg IBOR Fallback Rate Adjustments (Rule Book) · BIS working papers on RFR transition.

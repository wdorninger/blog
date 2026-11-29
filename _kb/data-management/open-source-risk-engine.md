---
title: "ORE: Open Source Risk Engine"
section: data-management
group: Tools
order: 30
summary: What ORE is (QuantLib-based open-source pricing, XVA and market-risk engine from LSEG Post Trade Solutions), its inputs (conventions, market-data keys, fixings, reference data), what is and isn't supported per product and analytic, and how it maps to the conventions on this site.
updated: 2026-11-28
tags: [ore, quantlib, xva, market-risk, simm, open-source, conventions]
related: [fx/currency-conventions, fx/fx-forward-points-outrights, fx/fx-volatility-surfaces, fx/fx-tenor-structure, market-data/risk-free-rates]
---

**ORE** (Open Source Risk Engine) is an open-source application for **pricing, cash flows, market risk,
exposure simulation, XVA and margin/capital analytics**. It is written in C++ on top of
[QuantLib](https://www.quantlib.org/) and released under the **Modified BSD licence**. It was started by
Quaternion Risk Management in 2016. Quaternion was acquired by Acadia (2021), and Acadia by **LSEG** (2023).
The project is now sponsored by **LSEG Post Trade Solutions**, which also offers commercial support. The
latest release at the time of writing is **1.8.17.0** (ORE 17, September 2026).

| Resource | Link |
|---|---|
| Source code, releases, examples, issues | [github.com/OpenSourceRisk/Engine](https://github.com/OpenSourceRisk/Engine) |
| Project site, FAQs | [opensourcerisk.org](https://www.opensourcerisk.org/) |
| Python package | `pip install open-source-risk-engine` ([PyPI](https://pypi.org/project/open-source-risk-engine/)) |
| Documentation | [Docs folder](https://github.com/OpenSourceRisk/Engine/tree/master/Docs): user guide, product catalogue, methodology, scripted trade guide |
| Vendor page | [LSEG: Open Source Risk Engine](https://www.lseg.com/en/post-trade/solutions/advise/open-source-risk-engine/your-open-source) |

## How ORE works

ORE is driven entirely by **configuration and data files** (XML and text), run by the `ore` command-line
executable, from Python (ORE-SWIG bindings, also Java), or through a proof-of-concept REST API.

| Input | File (typical) | Content |
|---|---|---|
| Master configuration | `ore.xml` | As-of date, input and output paths, which analytics to run |
| Portfolio | `portfolio.xml` | Trades in ORE XML (or scripted trades) |
| Netting and CSA | `netting.xml` | Netting sets, margin agreements, thresholds, MTA, IM |
| Market data | `market.txt` | `date key value` quotes (see below) |
| Fixings | `fixings.txt` | Historical index fixings, `date index value` |
| Market configuration | `todaysmarket.xml` | Which curves and surfaces to build, from which quotes |
| Curve configuration | `curveconfig.xml` | Curve and surface construction: instruments, interpolation, conventions |
| **Conventions** | `conventions.xml` | Day counts, calendars, spot days, settlement, quote conventions |
| Pricing engines | `pricingengine.xml` | Model and engine per product |
| Simulation | `simulation.xml` | Monte Carlo model, grid, calibration |
| Sensitivity, stress, VaR | `sensitivity.xml`, `stressconfig.xml` … | Shifts, scenarios, history |
| Reference data | `referencedata.xml` | Bond, equity, credit index, currency reference data |

### Market-data keys

Every quote is one line, `date key value`, with a structured key. Examples from the user guide:

```
2011-01-31 MM/RATE/EUR/2D/3M                 0.010200    # deposit, 2 days fwd start, 3M
2011-01-31 IR_SWAP/RATE/EUR/2D/3M/5Y         0.026870    # swap vs 3M index, 5Y
FX/RATE/EUR/USD                                          # FX spot
FXFWD/RATE/EUR/USD/1M                                    # forward points (scaled by PointsFactor)
FXFWD/PRICE/EUR/USD/3M                                   # forward outright
FX_OPTION/RATE_LNVOL/EUR/USD/3M/ATM                      # FX vol; strikes ATM, RR, BF
SWAPTION/RATE_LNVOL/EUR/5Y/10Y/ATM                       # swaption vol (expiry/term)
CAPFLOOR/RATE_LNVOL/EUR/10Y/6M/1/1/0                     # cap/floor ATM vol
CDS/CREDIT_SPREAD/JPM/SNRFOR/USD/5Y                      # CDS spread (name/seniority/ccy/tenor)
COMMODITY/PRICE/PM:XAUUSD/USD                            # commodity spot
SEASONALITY/RATE/MULT/EUHICPXT/JAN                       # inflation seasonality
```

Fixings file (`index name` formats such as `EUR-EURIBOR-6M`, `USD-SOFR`, `GBP-SONIA`):

```
20150202 EUR-EURIBOR-3M 0.00055
20150202 EUR-EURIBOR-6M 0.00134
```

### Conventions are reference data

`conventions.xml` holds exactly the conventions described on this site, one node per instrument type:
zero, deposit, future, FRA, **OIS**, swap, average OIS, tenor basis, **FX**, cross-currency basis, inflation,
Ibor and **overnight index**, swap index, **FX option**, commodity forward and future, CDS and bond yield
conventions. For example:

```xml
<FX>
  <Id>EUR-USD-FX</Id>
  <SpotDays>2</SpotDays>                 <!-- spot lag -->
  <SourceCurrency>EUR</SourceCurrency>
  <TargetCurrency>USD</TargetCurrency>
  <PointsFactor>10000</PointsFactor>     <!-- pip scaling for forward points -->
  <AdvanceCalendar>TARGET,US</AdvanceCalendar>
  <SpotRelative>true</SpotRelative>      <!-- tenors from spot -->
  <EOM>true</EOM>                        <!-- end-to-end rule -->
  <Convention>ModifiedFollowing</Convention>
</FX>

<FxOption>
  <Id>EUR-USD-FXOPTION</Id>
  <FXConventionID>EUR-USD-FX</FXConventionID>
  <AtmType>AtmDeltaNeutral</AtmType>
  <DeltaType>Spot</DeltaType>
  <SwitchTenor>2Y</SwitchTenor>           <!-- long-dated: forward delta -->
  <LongTermAtmType>AtmDeltaNeutral</LongTermAtmType>
  <LongTermDeltaType>Fwd</LongTermDeltaType>
  <RiskReversalInFavorOf>Call</RiskReversalInFavorOf>
  <ButterflyStyle>Broker</ButterflyStyle> <!-- market vs smile strangle -->
</FxOption>
```

ORE also supports **FX option time weighting** (weekday, trading-centre and event weights, for example a weight
of 8 on a US election day), the variance-time weighting described in
[volatility surfaces]({{ site.baseurl }}{% link _kb/fx/fx-volatility-surfaces.md %}), and the **IBOR fallback**
configuration (RFR + ISDA spread) described in
[risk-free rates]({{ site.baseurl }}{% link _kb/market-data/risk-free-rates.md %}).

Mapping to this site: spot days and calendars → [currency conventions]({{ site.baseurl }}{% link _kb/fx/currency-conventions.md %}),
points factor → [pips and forward points]({{ site.baseurl }}{% link _kb/fx/fx-forward-points-outrights.md %}),
tenors and EOM → [tenor structure]({{ site.baseurl }}{% link _kb/fx/fx-tenor-structure.md %}).

## What ORE supports

### Analytics

| Area | Supported |
|---|---|
| Pricing | NPV, cash-flow generation, curve and surface building, additional results per trade |
| Market risk | Sensitivities (also converted to the **par** domain, multi-threaded, partly AAD), stress tests (also par), parametric VaR (delta, delta-gamma normal, Cornish-Fisher, saddlepoint), **historical simulation VaR**, backtesting, **P&L and P&L explain** |
| Exposure | Monte Carlo exposure simulation: EE/EPE, ENE, PFE, Basel (IMM-style) exposure measures, with netting, variation margin and initial margin |
| XVA | **CVA, DVA, FVA, COLVA, MVA**, plus XVA sensitivities, XVA P&L explain and XVA stress testing |
| Initial margin | **ISDA SIMM** from CRIF (recent SIMM versions, including stressed SIMM in ORE 17), dynamic SIMM with AAD path-wise sensitivities |
| Regulatory capital | **SA-CCR, BA-CVA, SA-CVA** |
| Credit | Portfolio credit model (default simulation) |
| Models | Cross-currency LGM (Hull-White) for rates, lognormal FX and equity, Dodgson-Kainth or Jarrow-Yildirim inflation, commodity models, multi-factor Hull-White, American Monte Carlo for exotics and callables. Calibrated to curves, swaptions, FX and equity options, CPI caps and floors |
| Interfaces | Command line, Python and Java (SWIG), Jupyter / Excel / LibreOffice launchers, REST API (proof of concept), GPU and AAD (partly experimental) |

### Products

Coverage from the ORE user guide's coverage table (Y = supported; **N = not supported**):

| Product | Pricing and cash flows | Sensitivities | Stress | Exposure and XVA |
|---|---|---|---|---|
| Fixed and floating rate bonds and loans | Y | Y | Y | **N** |
| Interest rate swaps, caps/floors, swaptions, callable swaps, CMS (and CMS caps/floors) | Y | Y | Y | Y |
| FX forwards and average forwards, cross-currency swaps | Y | Y | Y | Y |
| FX European and Asian options, FX exotics¹ | Y | Y | Y | Y |
| Equity forwards, European and Asian options, exotics¹, equity future options | Y | Y | Y | Y |
| Equity swaps | Y | Y | Y | **N** |
| Commodity forwards, swaps, European, Asian and digital options, swaptions | Y | Y | Y | Y |
| CPI swaps, year-on-year inflation swaps | Y | Y | **N** | Y |
| CPI caps/floors, YoY inflation caps/floors | Y | Y | **N** | **N** |
| CDS and CDS options, index CDS and options, credit-linked swaps | Y | Y | **N** | Y |
| Index tranches and synthetic CDOs | Y | Y | **N** | Y |
| Composite trades, total return swaps and CFDs | Y | Y | Y | Y |
| Convertible bonds | Y | Y | Y | **N** |
| ASCOTs | Y | Y | Y | Y |
| Scripted trades² | Y | Y | Y | Y |
| Flexi swaps, balance-guaranteed swaps | Y | Y | Y | Y |

¹ FX and equity exotics: barrier, digital, digital barrier (FX), double barrier, European barrier, KIKO barrier
(FX), touch and double touch, outperformance options, pairwise variance swaps.
² **Scripted trades** model complex payoffs (accumulators, TARFs, PRDCs, basket options …) across IR, FX,
inflation, equity and commodity **but not credit**. New payoffs are added as scripts, without recompiling.

## What ORE does not provide

Some gaps are **by design**: ORE is a calculation engine, not a full risk platform. Others are product or
analytic gaps, according to the user guide and roadmap.

| Not included | What that means for you |
|---|---|
| **Market data sourcing** | No feeds or vendor connections. You supply quotes in ORE's key format, and fixings, and you keep both clean |
| **Reference and static data management** | Conventions, calendars, index definitions and security reference data are configuration files. You own their correctness, versioning and history (QuantLib calendars need checking and updating) |
| **Trade capture and lifecycle** | No booking, confirmation, settlement, or corporate-action processing. Trades arrive as XML snapshots |
| **Workflow, GUI, storage, audit** | No database, user interface, scheduling, entitlements or audit trail in the open-source engine. You build these around it or buy them |
| **Real-time and intraday** | A batch engine, not a streaming pricing service |
| **FRTB market-risk capital** | FRTB-SA is on the **roadmap**, not delivered. FRTB-IMA is not in scope |
| **Regulatory reporting** | Calculates SA-CCR, BA-CVA, SA-CVA and SIMM, but does not produce regulatory reports or submissions |
| **Exposure and XVA for some products** | **Bonds/loans, equity swaps and convertible bonds** have no exposure simulation or XVA |
| **Stress testing for inflation and credit** | CPI and YoY products, CDS, index CDS and CDOs have no stress-testing support |
| **Inflation option XVA** | CPI and YoY caps/floors have no exposure simulation or XVA |
| **Credit in scripted trades** | The scripting framework does not cover credit underlyings yet |
| **Structured credit and securitisations** | No MBS/ABS prepayment and waterfall models (beyond balance-guaranteed swaps) |
| **Experimental areas** | AAD for CVA sensitivities, GPU acceleration and the REST API are proof-of-concept or work in progress |

<div class="notice warn"><b>Coverage changes every release.</b> This table follows the user guide in the ORE
repository as of release 1.8.17.0 (ORE 17). Check the current <code>Docs/UserGuide</code> and release notes
before relying on a "Y" or an "N", and test the product with your own trade XML. Product XML is documented in
the separate ORE <i>Product Catalogue</i>.</div>

## Using ORE with a reference data platform

1. **Generate `conventions.xml`, calendars and index definitions** from your convention and calendar
   reference data (see [currency conventions]({{ site.baseurl }}{% link _kb/fx/currency-conventions.md %})),
   instead of hand-editing them.
2. **Map your market-data model** (curves, surfaces, quote types) to ORE's quote keys, and keep the mapping
   table under version control.
3. **Feed fixings** from the official administrator sources (see
   [risk-free rates]({{ site.baseurl }}{% link _kb/market-data/risk-free-rates.md %})), with history for
   compounding RFR legs.
4. **Snapshot everything** (inputs, configuration and ORE version) per run, so that results can be
   reproduced. BCBS 239 lineage expectations apply to XVA and risk outputs too.

## Sources

[ORE GitHub repository and user guide](https://github.com/OpenSourceRisk/Engine) ·
[opensourcerisk.org](https://www.opensourcerisk.org/) ·
[LSEG: ORE 17 announcement](https://www.lseg.com/en/about-us/new-at-lseg/announcing-ore-17-delivering-enhanced-risk-analytics-for-an-evolving-market) ·
[LSEG: ORE 12 release](https://www.lseg.com/en/media-centre/press-releases/acadia/2024/acadia-12th-update-open-source-risk-engine) ·
Lichters, Stamm and Gallagher, *Modern Derivatives Pricing and Credit Exposure Analysis* (2015).

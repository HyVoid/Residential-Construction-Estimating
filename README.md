# Residential Construction Estimating Excel Template (Free Core & Full Version): Home Building Cost Calculator, Material Takeoff (BOQ), Job Costing, Client Proposal & Cash-Flow Spreadsheet

<img width="2880" height="1428" alt="Residential construction estimating Excel template: 16-division cost dashboard preview" src="https://github.com/user-attachments/assets/3b3dc2a3-b7df-4a29-9644-4d9a86b9a5fa" />

![License: Apache 2.0 (Free Core, Browser Trial & Docs)](https://img.shields.io/badge/License-Apache%202.0%20(Free%20Core%2C%20Trial%20%26%20Docs)-blue.svg)
![Editions](https://img.shields.io/badge/Editions-Free%20Core%20(%240)%20%2B%20Full%20Version-brightgreen.svg)
![Platform](https://img.shields.io/badge/Platform-Microsoft%20365%20Excel%20%7C%20Browser%20Trial-informational.svg)
![Structure](https://img.shields.io/badge/Structure-16%20CSI%20Divisions-orange.svg)
![No Macros](https://img.shields.io/badge/VBA%20%2F%20Macros-None-success.svg)

> **Estimate, price and control a residential build in one Excel workbook.** Enter your blueprint quantities once. The workbook adds waste and material-only sales tax, rolls every line into the **16 CSI MasterFormat divisions**, benchmarks subcontractor bids against your own cost baseline, tracks budget against actual spend, and reports a **cost-per-square-foot (`$/sq ft`)** dashboard — for **first-time owner-builders, small general contractors, home remodelers and house flippers**, with no quantity-surveying background and no `$500+/month` software.
>
> - **Free Core (`$0`, 7 sheets):** the complete estimating and cost-control engine — `Takeoff → Waste & Tax → Cost Build-Up → Division Summary → Subcontractor Comparison → Budget Control → Dashboard`.
> - **Full Version (optional one-time purchase, 15 sheets + `Sample_Data_Pack.xlsx`):** the same engine plus eight added sheets for overhead and markup pricing, a print-ready client proposal, change orders, lender draw schedules and cash-flow warnings, Good / Better / Best value-engineering scenarios, takeoff converters and a reusable pricebook.

**Before you start**

- Requires **Microsoft 365 desktop Excel** (Windows or Mac). The workbooks use dynamic-array functions such as `BYROW`, `LAMBDA`, `HSTACK` and `CHOOSEROWS`; Excel 2021 and earlier do not include them and show `#NAME?`. The Full Version also uses `XLOOKUP`, `FILTER` and checkbox cells. No macros, add-ins or external connections.
- One project per workbook file. Capacity: **46 BOQ line items** (`02_BOQ_Takeoff` rows 7–52) across the 16 divisions. Save a copy per project.
- This is a lightweight estimating and cost-control workbook, not an accounting system, a scheduling tool or a construction ERP (see [Out of Scope & Honest Boundaries](#out-of-scope--honest-boundaries)).

---

## Available Editions & Access Options

Both Excel editions solve the **same business problem** and share the exact same Master BOQ calculation engine (`00_Parameters` through `06_Dashboard`). The Full Version adds eight pricing, quoting, change-order, cash-flow, scenario, converter and pricebook sheets — plus two automated integrations into core sheets and the bundled `Sample_Data_Pack.xlsx` — without altering the core estimating engine. The Browser Trial Experience is a lightweight workflow preview, not a separate Excel edition.

### Browser Trial vs. Free Core vs. Full Version at a Glance

| Capability / Component | Browser Trial Experience | Free Core (`.xlsx`) | Full Version (`.xlsx` + `Sample_Data_Pack.xlsx`) |
|---|:---:|:---:|:---:|
| **Best For** | Testing the takeoff, waste & tax flow in 2 minutes | Building an internal cost baseline & controlling job budgets | Pricing bids, sending client PDFs, managing COs & lender draws |
| **Offline Bid & Margin Privacy** | Runs in browser (sandbox only) | **100% Offline** on your PC | **100% Offline** on your PC |
| **Save & Reuse Unlimited Projects** | Session-only preview | Unlimited local copies | Unlimited local copies |
| **Core 7 Sheets** (`00_Parameters` – `06_Dashboard`, 46 BOQ rows) | Simplified web preview | Included | Included |
| **Waste Factor & Material-Only Sales Tax Engine (`02_BOQ_Takeoff`)** | Simplified web preview | Included (manual unit & rates) | **Included + `Item ID` auto-fill** from Pricebook |
| **16 CSI Division Roll-Up & Executive `$/sq ft` Dashboard (`03`, `06`)** | Basic KPI summary | Included (with Top 3 drivers & 5 charts) | Included |
| **3-Quote Subcontractor Bid Leveling & Variance Alerts (`04`)** | — | Included | Included |
| **Budget vs. Actual Control & `OVER BUDGET` Flags (`05`)** | — | Included (manual approved budget) | **Included + Revised Approved Budget** synced from COs |
| **Overhead, Margin ⇄ Markup Pricing & Break-Even Engine (`07_Pricing_Markup`)** | — | — | **Included** |
| **Print-Ready 2-Page Client Proposal PDF with Hidden Costs (`08_Client_Proposal`)** | — | — | **Included** |
| **100-Row Change Order Log & 1-Page Signable Form (`09`, `09b`)** | — | — | **Included** |
| **Lender Draw Schedule, A/R Aging & `CASH FLOW NEGATIVE` Forecast (`10`)** | — | — | **Included** |
| **Good / Better / Best Tiers, VE Checkboxes & Material Stress Test (`11`)** | — | — | **Included** |
| **8 Trade Takeoff Converters (`12`) & 200-Item Master Pricebook (`13`)** | — | — | **Included** |
| **Bundled `Sample_Data_Pack.xlsx`** (7 paste-ready test & showcase scenarios + reset) | — | — | **Bundled** |
| **Access / Price Terms** | Free — no signup | **Free (`$0`)** on store or via Google Sheets request | **Optional one-time purchase** (selected on the same store page) |
| **License** | Apache 2.0 | Apache 2.0 | Commercial (Full Version & `Sample_Data_Pack.xlsx`) |

**Try the workflow:** [Open the Browser Trial Experience](https://hyvoid.github.io/Residential-Construction-Estimating/) — explore a representative takeoff-to-dashboard flow in your browser: enter sample quantities and unit rates, adjust waste and material-only sales-tax rules, and observe how the cost build-up and KPI summary respond *(no signup)*. This experience demonstrates the problem-solving process only; it is **not** an additional edition and does **not** include the full analysis capabilities of the Excel workbook — including the complete 46-line / 16-division workbook structure, subcontractor bid leveling, budget-vs.-actual tracking, or any Full Version modules (`07`–`13`, `09b`, and `Sample_Data_Pack.xlsx`).

**Use the Excel workbench:** [Compare Free Core and Full Version on Theseus Workshop](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating) — both editions are selected on the same product page. Choose the workbook edition that includes the complete 16-division model, bid comparison, budget control and, in the Full Version, the pricing, proposal, change-order, cash-flow, scenario, converter and pricebook sheets.

**Alternative delivery route — Google Sheets copy of Free Core (not a separate edition or browser trial):**
If the store checkout is not convenient, leave your **email address** (you may write `name [at] domain.com`, and delete the comment after you receive the link) and this repository name (`residential-boq-template`) in [GitHub Discussions](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions). We will send a free **Google Sheets** download link within **24 hours**. Some dynamic-array formulas may behave differently outside desktop Excel, so use the `.xlsx` in Microsoft 365 for the full automated behavior.

---

## What It Helps You Track

The tables below cover the full capabilities of the Excel workbook. *(The Browser Trial Experience demonstrates only a simplified subset of the core takeoff, waste/tax, and summary flow; full tracking and multi-sheet controls require the Excel workbook.)*

### Core estimating and cost control (Free Core & Full Version)

| User question / problem | What the workbook handles | Result or decision supported |
|---|---|---|
| *What will this build really cost once waste and sales tax are included?* | Raw blueprint quantity × (1 + waste %) × unit rate; **sales tax is applied to materials only**; labour and equipment/sub are kept separate. | An auditable cost per line (`Material Cost`, `Labour Cost`, `Equip/Sub Cost`, `Total Item Cost`) in `02_BOQ_Takeoff`. |
| *Where does the money sit across the trades?* | Every line rolls into the 16 CSI divisions with a cost share and cost per square foot. | A division table (`03`) and a Top 3 cost-driver ranking on the dashboard. |
| *Is the cheapest subcontractor bid a bargain or a trap?* | Up to 3 quotes per division are compared with your own bottom-up estimate. | Lowest quote, lowest vendor, `$` and `%` variance, with `N/A` when there is nothing comparable (`04`). |
| *Is any trade running over budget — and is it too late to fix it?* | Estimated baseline, approved budget and actual spend side by side per division. | `OVER BUDGET` / `OK` per trade and a budget-variance chart (`05`, `06`). |
| *What is my all-in number and my `$/sq ft` benchmark?* | Contingency reserve and gross floor area applied to the roll-up. | Total Estimate, Contingency, Grand Total and `$/sq ft` (`06`). |
| *Is a bad line quietly breaking the total?* | Division dropdown, numeric-only quantity and rate fields, blank-waste inheritance. | Orphan or mistyped lines are prevented at entry (see validation rules in [Technical Details](#technical-details)). |
| *What does an empty or half-filled workbook show?* | Cost outputs display blank — not `$0` or `#DIV/0!` — until a BOQ exists. | A clean starting state for each new project. |

### Pricing, quoting, change control and cash flow (Full Version only)

| User question / problem | What the workbook handles | Result or decision supported |
|---|---|---|
| *My 20% markup — what margin is that, and does overhead eat it?* | Overhead entry (fixed `$` and `%` of hard cost); converters between target gross margin, target net margin and markup; break-even price. | Active markup, contract price, gross profit, net profit and a profit status: `ON TARGET`, `THIN`, `LOSS` or `NO PRICE YET` (`07`). |
| *How do I send a client a price without exposing my costs?* | Division prices include markup; scope text, validity, payment terms, exclusions and signature blocks are assembled for print. | A 2-page Letter proposal exported to PDF — internal cost, waste and overhead never appear (`08`). |
| *What did the owner just ask me to change — and who approved it?* | Numbered change orders with division, reason, internal cost, client charge and status. | Revised Contract Value, pending-CO exposure, stale-pending flag, and a 1-page signable form (`09`, `09b`). |
| *Is a "legitimate extra" being reported as an overrun?* | Approved change-order cost is added to the division's approved budget. | A **Revised Approved Budget** used for the `OVER BUDGET` test (`05`). |
| *Will the bank's draw schedule leave me out of pocket?* | Divisions are mapped to milestones with tick boxes; billed, collected and paid-out amounts are tracked. | Milestone draw amounts, A/R aging, net cash position, `CASH FLOW NEGATIVE` / `CASH FLOW OK`, and a forecast of the funding you must pre-pay (`10`). |
| *The client says it is `$20,000` over budget. What do I cut first?* | Good / Better / Best tiers, optional-item checkboxes ranked by savings per unit of owner importance, a target-budget bar. | `WITHIN TARGET` / `OVER TARGET BY $…` and the profit protected versus simply discounting (`11`). |
| *What if lumber and steel jump 20%?* | A material-price stress test across your commodity-exposed share of material cost. | Maximum funding requirement and net-margin verdict at base, `+10%`, `+20%` and a custom escalation (`11`). |
| *How many sheets of drywall, yards of concrete, gallons of paint?* | Eight geometry calculators with waste and rounding rules. | Paste-ready purchase quantities for `02_BOQ_Takeoff` (`12`). |
| *Do I re-type the same unit prices on every job?* | A personal pricebook keyed by `Item ID`, with price-age tracking. | Unit and rates auto-filled in `02`; stale prices (older than 180 days) turn red (`13`). |

---

## Quick Start Workflow

### Core workflow (Free Core & Full Version)

1. **Set the project rules once (`00_Parameters`).** Enter the default **waste %**, **contingency %** and **sales-tax %**; the master 16-division list is in `E4:E19`.
2. **Define the project (`01_Project_Setup`).** Enter the project details and **Gross Area (sq ft)**, the denominator for every `$/sq ft` figure.
3. **Enter the takeoff (`02_BOQ_Takeoff`, rows 7–52).** Pick the division, add item details, enter net `Base Qty` and unit. Leave `Item Waste %` blank to inherit the default, or type an override. Enter Material, Labour and Equip/Sub rates *(Full Version: pick an `Item ID` and the unit and rates fill themselves)*. Adjusted quantity, taxed material, labour, equipment and totals calculate automatically.
4. **Compare bids and track spend (`03` → `05`).** Review the division roll-up in `03`; paste up to three subcontractor quotes per division into `04!C7:E22`; enter approved budgets and actual spend in `05!C7:D22`.
5. **Read the dashboard (`06`).** Check Total Estimate, Contingency, Grand Total, `$/sq ft`, the cost composition and the Top 3 cost-driving divisions.

> **Browser trial note:** You can rehearse a simplified version of the waste/tax rules, takeoff inputs and KPI summary (parts of steps 1, 3 and 5) in the [Browser Trial Experience](https://hyvoid.github.io/Residential-Construction-Estimating/). Full project setup, the complete 46-line / 16-division model, subcontractor bid comparison, budget control (steps 2 and 4), and all extended steps below run in the Excel workbook.

### Extended workflow (Full Version only)

6. **Build your pricebook and quantities (`13`, `12`).** Save your standard items once; use the converters to turn room dimensions into purchase quantities and paste them into `02`.
7. **Price the job (`07_Pricing_Markup`).** Enter overhead, choose the pricing mode (target gross margin, target net margin or manual markup) and read the break-even price, contract price and profit status. Fill in the company, client, validity, payment terms and exclusions in section 7.
8. **Issue the proposal (`08_Client_Proposal`).** Press `Ctrl + P` and save as PDF. Send the PDF, not the workbook.
9. **Log every change (`09`, `09b`).** Record each change order before work starts; set `Approved` only after the owner signs the one-page form. Approved changes update the revised contract value, `05` and `10`.
10. **Plan and monitor cash (`10_Draw_Schedule_CashFlow`).** Tick which milestone(s) each division bills in; record billed, collected and paid-out amounts; act on `CASH FLOW NEGATIVE`.
11. **Negotiate with options (`11_Scenario_VE_Simulator`).** Compare Good / Better / Best, untick optional items to bring the price under the client's or lender's limit, and stress-test material prices.

---

## The Industry Law Behind Residential Construction Estimating (And 4 Costly Blind Spots)

If you have ever priced a home build or major remodel from a rough square-foot rule of thumb — only to watch supply-house bills, lowball sub quotes, and mid-job extras quietly wipe out your contingency and profit before framing is even finished — you have already run into the first law of residential estimating:

> **True building cost is governed by net takeoff, cutting waste, material-only tax, and live trade control — never by rough square-foot averages or unverified lump-sum quotes.**

Whether you are a first-time owner-builder preparing a lender budget, a small general contractor pricing a custom build, a remodeler managing finish allowances, or a house flipper underwriting a rehab, hand-built spreadsheets routinely fail because of **four predictable blind spots**:

### 1. The "Blueprint vs. Checkout Register" Blind Spot (The Hidden 13.4% Material Leak)

Imagine measuring **`1,000 sq ft` of flooring at `$4.00/sq ft`** and budgeting **`$4,000`**. On paper, the math looks clean.

At the supply house, two real-world multipliers hit immediately:

- **Cutting & Ordering Waste (`5%–15%`):** You never buy exact net floor area; at `5%` waste you must purchase **`1,050 sq ft`**.
- **Material-Only Sales Tax (`8%`):** Sales tax is charged on the *entire purchased material quantity*, while labour and equipment rentals are kept separate.

That `$4,000` line actually rings up at **`$4,536`** (`1,000 × 1.05 × $4.00 × 1.08`). Across **`$100,000`** of materials, that silent **`13.4%`** leak costs **`$13,400`** before a single hammer swings.

**One-minute worked example** — a `2,000 sq ft` house with `5%` default waste, `10%` contingency and `8%` sales tax, showing one flooring line (`Base Qty 1,000 sq ft`, Material `$4.00`, Labour `$2.50`, Equip/Sub `$0.50`, waste blank so it inherits `5%`):

```text
1. Adjusted purchase quantity : 1,000 × (1 + 5%)           = 1,050 sq ft
2. Taxed material cost        : 1,050 × $4.00 × (1 + 8%)   = $4,536
3. Labour (no tax)            : 1,050 × $2.50              = $2,625
4. Equip / Sub                : 1,050 × $0.50              = $525
-------------------------------------------------------------------
   Total line cost            : $4,536 + $2,625 + $525     = $7,686
```

Across all 16 divisions, if hard costs total `$300,000`, adding `10%` contingency (`$30,000`) gives a **`$330,000` Grand Total** and an auditable **`$165 / sq ft`** benchmark.

### 2. The "Blind Lump-Sum Quote" Blind Spot (Bargain or Missing Scope?)

When subcontractor bids arrive by email with no bottom-up baseline to benchmark them against, the cheapest number looks like an instant win — until a missing allowance triggers a costly mid-build extra. If your own estimate for a trade is **`$42,000`**, a **`$38,000`** bid is **`-9.5%`** (audit immediately for omitted scope), while a **`$48,500`** bid is **`+$6,500 (+15.5%)`** (negotiate or re-bid). `04_Subcontractor_Comparison` exposes that variance the moment you paste up to three quotes per division.

### 3. The "80/20 Trade Concentration" Blind Spot (Cutting Finishes While Core Trades Bleed)

On most residential builds, just three divisions — typically **Framing, Concrete/Foundation, and MEP** — carry half or more of total hard cost. Spending hours trimming `$1,500` off light fixtures cannot rescue a `10%` estimating miss in structural framing. `06_Dashboard` automatically ranks your **Top 3 cost-driving divisions** so your pricing review focuses where the money actually sits.

### 4. The "Shoebox-Receipt Post-Mortem" Blind Spot (Discovering Overruns Six Months Too Late)

Overruns discovered in month 6 are permanent losses; overruns caught in month 1 can still be value-engineered or offset. When invoices sit in email or folders instead of next to the original estimate, budgets silently drift past the point of recovery. `05_Budget_Cost_Control` keeps **Estimated Baseline, Approved Budget, and Actual Spend** side by side across all 16 divisions and flags **`OVER BUDGET`** the moment a trade crosses the line.

---

## Why "Understanding the Theory" Is Easy — But Building It Yourself Breaks

Once you see those four blind spots, the principle sounds deceptively simple: *"Just list your quantities, multiply by unit prices, add waste, tax and markup, and sum the totals."*

So why do so many owner-builders, remodelers, and small contractors lose a weekend trying to build an estimating spreadsheet in Excel — only to end up with fragile formulas they still do not fully trust?

**Because residential estimating, bidding, and job costing require 8 interacting factors to stay synchronized at the same time:**

| Cross-Interacting Factor | What Goes Wrong in a DIY Spreadsheet | How This Workbook Handles It |
| :--- | :--- | :--- |
| **1. Global vs. Line-Level Waste & Material-Only Tax** | Hardcoding `=1000*1.05` makes global changes impossible, and applying sales tax to the whole row accidentally taxes labour and equipment rentals. | Stores net `Base Qty` once in `02_BOQ_Takeoff`; blank waste inherits `00_Parameters`, line overrides stay auditable, and sales tax applies to **materials only**. |
| **2. Dynamic 16-Division Roll-Ups & Zero-Pollution Controls** | Inserting rows breaks fixed `=SUM(D2:D50)` ranges; empty lines output `$0` or `#DIV/0!`, and missing quotes plot false zeros on charts. | Uses `SUMIFS` across the full takeoff range by master CSI division (`03`), displays `N/A` / `#N/A` where data is not comparable (`04`), and uses `BOQ_Empty` so blank projects display clean instead of `$0` or errors. |
| **3. Bottom-Up Baseline vs. Subcontractor Bids** | Comparing three vendor quotes across 16 trades by hand leads to copy-paste errors and hides whether the lowest bid is dangerously below cost. | Dynamic array formulas (`BYROW`, `LAMBDA`, `XLOOKUP`) in `04_Subcontractor_Comparison` identify the lowest quote, lowest vendor, and `$` / `%` variance automatically. |
| **4. Markup vs. Margin & Overhead Erosion *(Full Version)*** | Quoting a `20%` markup yields only a `16.7%` gross margin (`Margin = Markup ÷ (1 + Markup)`), and insurance, permits, fuel, and supervision still come out of that gross profit. | `07_Pricing_Markup` deducts fixed and `%` overhead to report break-even price and net profit, converts margin ⇄ markup, and solves target net margin `n` via `Markup = (Overhead + n × Cost Base) ÷ (Cost Base × (1 − n))`. |
| **5. Scope Creep & False Overrun Alarms *(Full Version)*** | Verbal owner extras go unbilled — or, if tracked informally, legitimate approved additions make the trade look `OVER BUDGET` in cost control. | `09_Change_Order_Log` & `09b_CO_SignOff_Form` price each CO with your fee, flag pending COs over 30 days, and auto-sync approved COs into Revised Contract Value and each division's **Revised Approved Budget** (`05`). |
| **6. Paper Profit vs. Jobsite Cash Crunch *(Full Version)*** | Crews and supply houses must be paid before lender draws clear, leaving a profitable job short of working capital mid-build. | `10_Draw_Schedule_CashFlow` maps divisions to milestone draws, tracks billed, collected and paid-out cash plus A/R aging, flags `CASH FLOW NEGATIVE`, and forecasts peak pre-funding gaps. |
| **7. Value Engineering Without Giving Away Margin *(Full Version)*** | Cutting `$20,000` off an over-budget bid with a flat discount comes straight out of your net profit instead of scope. | `11_Scenario_VE_Simulator` prices Good / Better / Best tiers and optional checkboxes at your active markup, ranks cuts by *savings per unit of owner importance*, and runs `+10%` / `+20%` / custom material-price stress tests. |
| **8. Client-Safe Output & Whole-Dollar Reconciliation *(Full Version)*** | Sending raw Excel tabs exposes internal unit costs, waste, and overhead — or hidden rounding decimals cause printed division lines not to add up to the quote total. | `08_Client_Proposal` exports a 2-page PDF showing client prices only, rounded to whole dollars per division (`07`) so the displayed proposal lines always sum exactly to the printed total. |

---

## Everyday DIY Spreadsheets vs. This Workbook

| Real-World Challenge | Hand-Built Spreadsheets | This Residential Estimating Workbook |
| :--- | :--- | :--- |
| **Calculating Real Material Costs** | Hardcoded waste (`=1000*1.05`) and forgotten or misapplied sales tax hide a `13%+` material leak. | **Single-Source BOQ Engine:** Enter net blueprint quantities once (`02`); global/line waste and material-only sales tax roll up across all 16 CSI divisions automatically (`03`). |
| **Spotting Risky Subcontractor Bids** | Quotes stay buried in email with no internal baseline to catch omitted scope or inflated pricing. | **3-Quote Bid Leveling:** Benchmarks Sub A / B / C against your own estimate per division with lowest-vendor callouts, `$` / `%` variance, and explicit `N/A` markers (`04`). |
| **Catching Cost Overruns Early** | Receipts pile up in folders until the budget is blown in month 6. | **Live Budget Control:** Tracks Estimate, Approved Budget, and Actual Spend side by side with `OVER BUDGET` / `OK` flags (`05`), plus Top 3 cost-driver tracking on `06_Dashboard`. |
| **Protecting Profit & Handling Change Orders** | Confusing markup with margin and doing verbal extras quietly wipe out net profit. | **Pricing & Change-Order Sync *(Full Version)*:** Models overhead, break-even, and target net margin (`07`), captures signed COs (`09`, `09b`), and updates Revised Approved Budgets (`05`) and contract value automatically. |
| **Avoiding Mid-Build Cash Crunches** | Flat project budgets ignore when lender draws arrive versus when crews and suppliers must be paid. | **Draw Schedule & Cash-Flow Warnings *(Full Version)*:** Maps trades to lender milestones, tracks A/R aging, flags `CASH FLOW NEGATIVE`, and forecasts peak working-capital needs (`10`). |
| **Negotiating Over-Budget Bids & Presenting to Clients** | Sending a messy cost table exposes internal rates, and flat discounting cuts straight into profit. | **Client PDF Proposal & VE Simulator *(Full Version)*:** Exports a clean 2-page client-only PDF (`08`) and trims scope with Good / Better / Best options (`11`) while preserving margin percentage. |

---

## Who Uses It, Where It Applies & Honest Boundaries

### Who Uses It

- **First-time owner-builders and self-build homeowners** — a lender-ready 16-division budget with realistic `$/sq ft` benchmarks and a contingency reserve before buying land or meeting a loan officer.
- **Small general contractors and custom home builders** — standardized bids, protected margin, repeatable estimates in under an hour; *(Full Version)* priced proposals, change orders and draw schedules.
- **Home remodelers and handyman businesses** — kitchen, bath, basement and addition jobs where demolition waste, owner upgrades and allowances need strict control.
- **House flippers and real-estate investors (BRRRR / fix-and-flip)** — underwrite a rehab scope with real taxed material costs and labour rates before making an offer; *(Full Version)* lay out hard-money draw milestones.
- **Junior estimators and specialty subcontractors** — consistent order quantities and crew-cost build-ups across bid revisions.

### Where It Applies

- Single-family residential new construction, additions and remodels organized by the 16 CSI MasterFormat divisions in `00_Parameters`.
- One project per workbook, up to 46 takeoff lines.
- US-style pricing conventions: sales tax on materials, `sq ft`, cubic yards, 4×8 sheet goods.

### Out of Scope & Honest Boundaries

**Out of scope**

- Multi-user cloud collaboration, double-entry accounting (e.g. QuickBooks), payroll, and critical-path or Gantt scheduling.
- Commercial, civil or multi-building projects with thousands of BOQ lines.

**Honest boundaries — what a spreadsheet cannot do for you**

1. *Takeoff sign-off:* the workbook records your quantities; a person must verify the measurements before lumber or concrete is ordered.
2. *Drawing revision control:* keeping everyone on the latest plan set is a process, not a column.
3. *Like-for-like subcontractor scopes:* variance is flagged instantly, but Sub A and Sub B must still be bidding the same written scope.
4. *(Full Version)* Proposal terms, exclusions and change-order wording are **generic starting text** and not legal advice; have them reviewed against your local requirements.
5. *(Full Version)* The draw schedule is a planning aid, not a lender-certified document; the quantity converters are rules of thumb; commodity-exposure shares and sample prices in the Full Version are placeholders to replace with your own.

---

## Technical Details

<details>
<summary><strong>Expand technical reference: architecture, formulas, validation rules, sample data pack, trial scope & limits</strong></summary>

### Workbook Architecture (7 Free Core Sheets + 8 Full Version Sheets)

`02_BOQ_Takeoff` is the Single Source of Truth. Everything else reads from it or from the parameter sheets; no sheet keeps its own copy of a quantity.

| Sheet | Edition | Layer | Role | Entry |
|---|---|---|---|---|
| `00_Parameters` | Free Core | Control | Default waste %, contingency %, sales-tax %, currency, master division list | Manual |
| `01_Project_Setup` | Free Core | Control | Project identity, estimator, date, Gross Area | Manual |
| `02_BOQ_Takeoff` | Free Core | Master data | Line items, waste, tax, cost build-up (46 rows) | Manual + dynamic arrays |
| `03_Division_Summary` | Free Core | Analysis | Roll-up by division, cost share, cost per sq ft | Formulas |
| `04_Subcontractor_Comparison` | Free Core | Comparison | Internal estimate vs. Sub A / B / C quotes | Manual quotes + formulas |
| `05_Budget_Cost_Control` | Free Core | Control | Estimated vs. approved budget vs. actual, status flag | Manual + formulas |
| `06_Dashboard` | Free Core | Decision | KPIs, cost composition, Top 3 cost drivers, 5 charts | Formulas + charts |
| `07_Pricing_Markup` | Full Version | Pricing | Overhead, margin ⇄ markup, profit status, division pricing ledger, proposal settings | Manual + formulas |
| `08_Client_Proposal` | Full Version | Output | Print-ready 2-page client proposal (no inputs) | Formulas |
| `09_Change_Order_Log` | Full Version | Control | 100-row change-order log and contract summary | Manual + formulas |
| `09b_CO_SignOff_Form` | Full Version | Output | One-page signable change-order form | Selector + formulas |
| `10_Draw_Schedule_CashFlow` | Full Version | Cash | Milestone mapping, draws, A/R aging, warnings, funding forecast | Manual + formulas |
| `11_Scenario_VE_Simulator` | Full Version | Scenario | Good/Better/Best, value engineering, stress test | Manual + formulas |
| `12_Takeoff_Converters` | Full Version | Helper | Eight quantity calculators and a paste-ready summary | Manual + formulas |
| `13_Master_Pricebook` | Full Version | Library | 200-row reusable unit-price library | Manual + formulas |

```text
00_Parameters ─────────────┐
01_Project_Setup ──────────┤
                           ▼
13_Master_Pricebook ──► 02_BOQ_Takeoff  ◄── 12_Takeoff_Converters (paste-ready quantities)
  (Full: Item ID auto-fill)     │
                                ▼
                       03_Division_Summary ───────────────► 06_Dashboard
                                │
              ┌─────────────────┼──────────────────┐
              ▼                 ▼                  ▼
 04_Subcontractor_Comparison  05_Budget_Cost_Control  07_Pricing_Markup (Full)
                                ▲                  │  ├─► 08_Client_Proposal
                                │                  │  └─► 11_Scenario_VE_Simulator
              09_Change_Order_Log (Full) ──────────┤
                 ├─► 09b_CO_SignOff_Form           ▼
                 └─► Revised budget ──► 10_Draw_Schedule_CashFlow (Full)
```

### Browser Trial Experience Scope (GitHub Pages)

The [Browser Trial Experience](https://hyvoid.github.io/Residential-Construction-Estimating/) is a lightweight browser demonstration separate from the Excel workbook architecture above.

- **Demonstrated in browser:** representative takeoff quantities and unit rates, waste and material-only sales-tax rules, line-level cost build-up, and reactive KPI dashboard figures.
- **Intentionally omitted (Excel workbook only):** the full 46-line / 16-division workbook architecture (`00`–`06`), persistent project files, subcontractor bid leveling (`04`), budget-vs.-actual tracking (`05`), and all Full Version capabilities (`07`–`13`, `09b`, and `Sample_Data_Pack.xlsx`).

### Input vs. Formula Boundaries in `02_BOQ_Takeoff`

| Columns | Free Core | Full Version |
|---|---|---|
| `A` Division, `B` Item ID, `C` Description, `D` Drawing Ref, `E` Location, `F` Base Qty, `H` Item Waste % | Manual input | Manual input (`B` is a dropdown of pricebook codes; a missing or unknown code is highlighted red) |
| `G` Unit, `J` Material Rate, `L` Labour Rate, `N` Equip/Sub Rate | Manual input | **Lookup formulas** from `13_Master_Pricebook` by `Item ID`; type over a cell to override it for this project only |
| `I` Adjusted Qty, `K` Material Cost, `M` Labour Cost, `O` Equip/Sub Cost, `P` Total Item Cost | Dynamic-array formulas (anchored in row 7) — do not overwrite | Same |

### Core Formula Reference (Free Core & Full Version)

**Global parameters:** `00_Parameters!C4` = Default Waste % · `C5` = Contingency % · `C6` = Sales Tax % · `C7` = Currency · `E4:E19` = master divisions. `01_Project_Setup!C6` = Gross Area.

**BOQ engine (`02_BOQ_Takeoff`, rows 7–52):**
```excel
I7  =IF(F7:F52="","",F7:F52*(1+IF(ISNUMBER(H7:H52),H7:H52,'00_Parameters'!$C$4)))
K7  =IF(F7:F52="","",I7:I52*J7:J52*(1+'00_Parameters'!$C$6))
M7  =IF(F7:F52="","",I7:I52*L7:L52)
O7  =IF(F7:F52="","",I7:I52*N7:N52)
P7  =IF(F7:F52="","",K7:K52+M7:M52+O7:O52)
```

**Division roll-up (`03_Division_Summary`):**
```excel
A7  ='00_Parameters'!E4:E19
B7  =SUMIFS('02_BOQ_Takeoff'!$K$7:$K$52,'02_BOQ_Takeoff'!$A$7:$A$52,$A$7#)   ' likewise C (M), D (O), E (P)
F7  =IFERROR($E$7#/SUM($E$7#),0)                                              ' Cost Share %
G7  =$E$7#/'01_Project_Setup'!$C$6                                            ' Cost / sq ft
```

**Bid leveling (`04_Subcontractor_Comparison`):**
```excel
B7  ='03_Division_Summary'!$E$7#                                              ' internal estimate
F7  =BYROW($C$7:$E$22,LAMBDA(row,IF(COUNT(row)=0,NA(),MIN(row))))             ' lowest quote
G7  =BYROW($C$7:$E$22,LAMBDA(row,XLOOKUP(MIN(row),row,$C$6:$E$6,"N/A")))      ' lowest vendor
H7  =$F$7#-$B$7#                                                              ' variance $
I7  =IFERROR(($F$7#-$B$7#)/$B$7#,NA())                                        ' variance %
J7  =IF(ISNA($I$7:$I$22),0,NA())                                              ' chart marker: "no comparable data"
```

**Budget control (`05_Budget_Cost_Control`):**
```excel
' Free Core
E7  =HSTACK($D$7:$D$22-$C$7:$C$22, IF($D$7:$D$22>$C$7:$C$22,"OVER BUDGET","OK"))
' Full Version — compares actual with the REVISED approved budget in column I
H7  =SUMIFS('09_Change_Order_Log'!$F$7:$F$106,'09_Change_Order_Log'!$C$7:$C$106,$A$7:$A$22,
            '09_Change_Order_Log'!$H$7:$H$106,"Approved")                        ' Approved COs (cost)
I7  =IF(ISBLANK($C$7:$C$22),0,$C$7:$C$22)+$H$7:$H$22                             ' Revised Approved Budget
E7  =HSTACK($D$7:$D$22-$I$7:$I$22, IF($D$7:$D$22>$I$7:$I$22,"OVER BUDGET","OK"))
```

**Dashboard (`06_Dashboard`):** `B7 =SUM('03_Division_Summary'!$E$7#)` · `B8 =B7*'00_Parameters'!$C$5` · `B9 =B7+B8` · `B10 =B9/'01_Project_Setup'!$C$6` · Top 3: `=CHOOSEROWS(SORT(CHOOSECOLS('03_Division_Summary'!$A$7:$E$22,1,4),2,-1),1,2,3)`.

**Blank when empty (Free Core and Full Version).** A workbook-level name, `BOQ_Empty` (`=SUM('03_Division_Summary'!$E$7:$E$22)=0`), drives conditional formats that show BOQ-derived outputs in white-on-white while the BOQ is empty. Formula results are unchanged, so downstream formulas never break. The Full Version applies the same rule to its pricing, contract, draw and scenario outputs.

### Full Version Formula Reference

```excel
' 02_BOQ_Takeoff — pricebook lookups (rows 7–52)
J7  =IF($B7="",0,IFERROR(XLOOKUP($B7,Pricebook_Codes,'13_Master_Pricebook'!$E$7:$E$206),0))   ' L uses F, N uses G
G7  =IF($B7="","",IFERROR(XLOOKUP($B7,Pricebook_Codes,'13_Master_Pricebook'!$D$7:$D$206)&"",""))

' 07_Pricing_Markup
B29 =IF(B26>=1,0,B26/(1-B26))                                                    ' markup from target gross margin
B30 =IF(OR(B22=0,B27>=1),0,(B23+B27*B22)/(B22*(1-B27)))                          ' markup from target net margin
B31 =IF(B25="Target Gross Margin",B29,IF(B25="Target Net Margin",B30,B28))       ' active markup
B32 =B31/(1+B31)                                                                 ' margin implied by markup
D65 =ROUND(C65*(1+$B$31),0)                                                      ' client price per division (rows 65–80)
B39 =B37-B23                                                                     ' net profit = gross profit − overhead

' 09_Change_Order_Log (rows 7–106) and summary
G7  =IF(F7="","",F7*(1+CO_Fee_Rate))                                              ' customer charge
O9  =O7+O8                                                                       ' Revised Contract Value = original + approved COs

' 10_Draw_Schedule_CashFlow — equal split across ticked milestones
C38 =(1-$B$7)*SUMPRODUCT(--(D$15:D$30=TRUE),$K$15:$K$30)                         ' scheduled draw, milestone 2 (D..I for 2..7)
B55 =IF(F44>E44+$B$8,"CASH FLOW NEGATIVE","CASH FLOW OK")

' 11_Scenario_VE_Simulator
C31 =ROUND($B$9+C29*(1+$B$12),0)                                                 ' plan price; C29 = tier cost − baseline cost
B56 =IF(BOQ_Empty,NA(),B40-F54)                                                  ' current price after value engineering

' 08_Client_Proposal — only divisions with a price are listed
C24 =FILTER('07_Pricing_Markup'!$A$65:$A$80,'07_Pricing_Markup'!$D$65:$D$80>0,"")
```

### Data Validation & Entry Rules

| Field | Rule | Why |
|---|---|---|
| `00_Parameters!C4:C6` | Percentage values | Drive adjusted quantity, material tax and contingency |
| `00_Parameters!E4:E19` | Master division list (named range `Division_List`) | Exact matching for `SUMIFS` roll-ups |
| `01_Project_Setup!C6` | Greater than 0 | Valid `$/sq ft` denominator |
| `02_BOQ_Takeoff!A` | Division dropdown | No orphan lines |
| `02_BOQ_Takeoff!B` *(Full)* | Dropdown of pricebook codes; unknown codes allowed with a warning and highlighted red | Auto-fill without blocking custom items |
| `02_BOQ_Takeoff!F`, `J`, `L`, `N` | Numeric | Quantity and rates must be numbers; keep units in column `G` |
| `09!A` *(Full)* | Unique CO number (typed entry) | Duplicate CO numbers are blocked when typed; pasted data bypasses validation |
| `09!C/D/H`, `13!C`, `07` pricing mode | Dropdowns | Controlled vocabulary |
| Dynamic spill ranges | Keep formula columns below row 7 clear | Prevents `#SPILL!` |

### Cross-Sheet Parameter Traceability

```text
00_Parameters!C4        → 02!I7       Default Waste %       → Adjusted Qty
00_Parameters!C5        → 06!B8       Contingency %         → Contingency Reserve (and 07 when "Include")
00_Parameters!C6        → 02!K7       Sales Tax %           → Taxed Material Cost
00_Parameters!E4:E19    → 03!A7       Master Divisions      → Division Aggregation
01_Project_Setup!C6     → 03!G7, 06!B10   Gross Area        → $/sq ft
07!B33 (CO fee %)       → 09!G7       Change-order fee      → Customer Charge
09!H (status)           → 05!H7, 10!B15:B30, 09!O8   Approved → Revised budget / contract / draws
13!A7:G206              → 02!G7, J7, L7, N7   Pricebook     → Unit and rates
```

### Bundled `Sample_Data_Pack.xlsx` (Full Version)

`Sample_Data_Pack.xlsx` is delivered with the **Full Version**. It contains small, paste-ready demonstration data designed to trigger each alert combination and stress-test the formulas for onboarding, verification, and demos.

- **Workbook structure:** `README`, `Scenario_Guide`, `Control_Panel`, `Coverage_Map`, `Findings`, `S0_Reset`, then one sheet per scenario (`S1`–`S7`).
- **Seven scenarios (`S1`–`S7`) + reset (`S0_Reset`):** a healthy project (`S1`, full baseline); cost overruns rescued by change orders; a thin-margin overhead trap; a cash squeeze with aged receivables; an over-budget plan fixed with value engineering; mixed subcontractor quotes on bid day; and an edge-case stress set (unknown or missing item codes, quotes with no BOQ line, spend with no budget, a mistyped division, zero markup, an unmapped division).
- **Variants:** single-input toggles that demonstrate cause and effect (rejecting a change order, switching to target net margin, applying value-engineering cuts).
- **Supporting tabs:** `Control_Panel` (single cells to type), `Scenario_Guide` (what to paste and expected results), `Coverage_Map` (which alert fires in which scenario), and `Findings` (weak spots identified during testing).
- **How to use:** each block prints its exact paste address; use **Paste Special → Formulas** to preserve workbook formatting. Paste `S1` first for a clean baseline, as subsequent scenarios list only the blocks that differ. Dates use `=TODAY()-n` so aged invoices (e.g. 75 days outstanding) remain accurate whenever opened.

### Implementation Notes & Limitations

- **Requirements:** Microsoft 365 desktop Excel. Core sheets use `BYROW`, `LAMBDA`, `HSTACK`, `CHOOSEROWS`, `CHOOSECOLS`, `SORT` and spill references; the Full Version adds `XLOOKUP`, `FILTER` and checkbox cells. Older Excel versions show `#NAME?`.
- **Capacity:** 46 BOQ lines; 100 change orders; 200 pricebook items; 7 milestones (deposit + up to 6 mapped); 8 Good/Better/Best categories; 10 value-engineering items.
- **Designed `#N/A`:** grey `#N/A` cells in `04` and the marker columns of `04` and `05` are intentional; they make charts skip a point instead of plotting a false zero.
- **Proposal (`08`):** defaults to Letter, 2 pages; switch to A4 under Page Setup. Sending the `.xlsx` exposes the internal sheets; send the exported PDF.
- **Google Sheets copy:** provided for Free Core only and may not reproduce every dynamic-array behavior.
- **Not modeled:** payment terms, retainage and billing lag in the draw schedule; schedule logic; actual-cost accounting.

</details>

---

## Questions, Feedback & Ongoing Product Updates

This workbook is maintained and improved through practical use and user feedback. If you use the tool, you can ask questions, suggest improvements, report issues, or follow product updates through the links below.

- **Questions & workflow fit:** [Ask a question](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) *(to request the Free Core Google Sheets link within 24 hours, include your email address and this repository name, `residential-boq-template`)*
- **Ideas & improvements:** [Suggest an improvement](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug or issue:** [Open the product issue form](https://github.com/HyVoid/residential-boq-template/issues/new?template=bug-report.yml) — include the edition (Free Core or Full Version), workbook version, sheet name, Excel version, expected vs. actual result and steps to reproduce.
- **Product updates & changelog:** [Follow product updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

_Privacy reminder: this workbook handles project and pricing data. Do not post real client names or addresses, architectural drawings, tender or contract documents, supplier invoices, bank or lender documents, or confidential subcontractor pricing in public Issues or Discussions. Use synthetic figures such as those in `Sample_Data_Pack.xlsx`, or de-identified numbers. If you leave an email address to request the Google Sheets link, you may obfuscate it as `name [at] domain.com` and delete the comment after you receive the link. For the browser trial, do not upload production data, and do not assume how it processes or retains data from its interface alone._

---

## About Theseus Workshop

**Practical industry frameworks, simplified into everyday Excel tools.**

Theseus Workshop turns established business and operational logic into practical, lightweight decision tools. Our focus is to make useful analysis accessible through familiar spreadsheets, with clear workflows and without unnecessary software complexity.

- **Get this tool:** [Theseus Workshop Product Page](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating) *(Free Core and Full Version are selected on this page)*
- **Browse all toolkits:** [Theseus Workshop](https://www.theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)

### Companion Tools

- **[construction-estimating](https://github.com/HyVoid/construction-estimating)** — *What will this tender scope cost under current assumptions?* — Standardize construction tender estimating and turn finished bids into a reusable historical cost library.
- **[Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit)** — *How much concrete, formwork, earthwork and rebar does the foundation require?* — Trace foundation bids back to measured dimensions and automated bar bending schedules.
- **[Schedule-Driven-Construction-Cash-Curve-Workbook](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook)** — *In which weeks will planned value peak once the job is scheduled?* — Turn a schedule of values and planned dates into a Gantt schedule and a time-phased S-curve.
- **[aia-construction-cost-tracker-excel](https://github.com/HyVoid/aia-construction-cost-tracker-excel)** — *How do estimates and tracked costs align through project delivery?* — Track budgets against actual spend using AIA-standard billing and reporting formats.
- **[construction-project-management-excel](https://github.com/HyVoid/construction-project-management-excel)** — *What is my true cash position after change orders and progress draws?* — Unify budgets, approved change orders, progress billing and cash flow in one control framework.
- **[tunnel-cost-estimator-boq-excel](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel)** — *What will a drill-and-blast tunnel cost under a given excavation cycle?* — Model drilling, blasting, support, equipment and labour into a civil BOQ.

---

## License

### Free Core, Browser Trial Experience & Documentation — Apache License 2.0

The **Free Core** spreadsheet (`00_Parameters` through `06_Dashboard`), the **source code of the Browser Trial Experience**, and all **documentation** in this repository are released under the **Apache License 2.0**. See the [`LICENSE`](LICENSE) file for the full text.

### Full Version & `Sample_Data_Pack.xlsx` — Commercial License

The **Full Version** workbook — including the added sheets `07_Pricing_Markup`, `08_Client_Proposal`, `09_Change_Order_Log`, `09b_CO_SignOff_Form`, `10_Draw_Schedule_CashFlow`, `11_Scenario_VE_Simulator`, `12_Takeoff_Converters` and `13_Master_Pricebook`, and the integrations they add to the core sheets — and the bundled **`Sample_Data_Pack.xlsx`** are commercial products licensed under the terms stated on the [Theseus Workshop product page](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating). They are **not** covered by the Apache License 2.0. Buying the Full Version does not limit your Apache 2.0 rights to the Free Core files.

---

## Stay Connected with Theseus Workshop

This workbook is part of a wider collection of practical tools for recurring business decisions. **Theseus Workshop** turns established business and industry logic into straightforward Excel tools that everyday operators can use—without unnecessary software complexity.

If you would like to hear about new tools, practical workflow ideas, and updates from our work, you are welcome to follow along *(completely optional)*:

1. **Browse all toolkits:** [Theseus Workshop](https://theseusworkshop.com)
2. **Read the Journal:** [learn the magic here](https://blog.theseusworkshop.com/)
3. **subscribe to our latest updates:** [let's see what's cool next](https://theseusworkshop.com/subscribe)

Thank you again for being part of **Theseus Workshop**. We hope this workbook makes your project planning clearer, smoother, and more rewarding.

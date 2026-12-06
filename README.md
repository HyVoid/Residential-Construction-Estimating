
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
- This is a lightweight estimating and cost-control workbook, not an accounting system, a scheduling tool or a construction ERP (see [Honest boundaries](#who-uses-it-where-it-applies--honest-boundaries)).

---

## Available Editions & Access Options

All options below solve the **same business problem** — producing a traceable, taxed, waste-adjusted residential cost estimate and keeping the job on budget — and share the same Master BOQ engine (`00`–`06`). The Full Version extends that engine; it does not replace or change its core logic.

| Edition / offer | Intended user | Included capabilities / deliverables | Exclusions or limits | Access / price terms |
|---|---|---|---|---|
| **Free Core Edition** | Owner-builders, small contractors and flippers who need a reliable internal cost baseline and budget control | **7 sheets (`00`–`06`):** parameters, project setup, Master BOQ takeoff, division summary, subcontractor comparison, budget control, dashboard | Sheets `07`–`13` and the sign-off form; `Item ID` price auto-fill in `02`; change-order sync in `05`; `Sample_Data_Pack.xlsx` | **Free (`$0`).** Get it from the [Theseus Workshop store](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating), or use the Google Sheets request route below |
| **Full Version** *(Pro Contractor Edition)* | Contractors and operators who also price jobs, send client quotes, manage change orders and plan lender funding | Everything in Free Core, **plus 8 sheets (`07`, `08`, `09`, `09b`, `10`, `11`, `12`, `13`)**, two integrations into core sheets (see table below), and the bundled `Sample_Data_Pack.xlsx` — **15 sheets in total** | Not a CPM scheduler, accounting system or legal contract template | **Optional one-time purchase** — selected on the *same store page* as Free Core; see the page for the current price |

> **Where Free Core and the Full Version differ — the authoritative comparison**
>
> | Business need | Free Core (`$0`) | Full Version adds |
> | :--- | :--- | :--- |
> | **Takeoff, waste, tax & 16-division costing** | `00`–`03`: enter `Base Qty` and unit rates; waste, material-only tax, Material / Labour / Equip-Sub split and division roll-up are automatic. Unit and the three rates are typed in. | `13_Master_Pricebook` (up to 200 reusable items) — picking an `Item ID` in `02` **auto-fills Unit and all three rates**; `12_Takeoff_Converters` (8 quantity calculators: concrete, studs & plates, drywall, flooring, roofing, siding, paint, tile & grout) |
> | **Subcontractor bid leveling** | `04`: up to 3 quotes per division vs. your internal estimate; lowest quote, lowest vendor, `$` and `%` variance; `N/A` where there is no quote or no estimate | — (same) |
> | **Budget vs. actual control** | `05`: Estimated vs. Approved Budget vs. Actual per division, `OVER BUDGET` / `OK` | **Revised Approved Budget:** approved change orders raise the division budget, so legitimate additions are not reported as overruns |
> | **Executive dashboard** | `06`: Total Estimate, Contingency, Grand Total, `$/sq ft`, cost composition, Top 3 cost divisions, three division charts | — (same) |
> | **Pricing a bid** | Internal hard cost and contingency; copy the totals into your own proposal | `07_Pricing_Markup`: overhead entry, margin ⇄ markup converters, break-even price, profit status, division pricing ledger |
> | **Client quote** | — | `08_Client_Proposal`: 2-page Letter proposal, export to PDF with internal costs hidden |
> | **Mid-build changes** | Edit approved budgets by hand | `09_Change_Order_Log` (100 rows) and `09b_CO_SignOff_Form` (1-page signable form) |
> | **Lender funding & cash flow** | — | `10_Draw_Schedule_CashFlow`: milestone draws, A/R aging, `CASH FLOW NEGATIVE` warning, funding-gap forecast |
> | **Trimming an over-budget plan** | Adjust quantities and rates in the takeoff | `11_Scenario_VE_Simulator`: Good / Better / Best, value-engineering checkboxes, material price stress test |
> | **Sample data for testing & demos** | — | `Sample_Data_Pack.xlsx` — see [Bundled Sample_Data_Pack.xlsx](#bundled-sample_data_packxlsx-full-version) |

**Try the workflow:** [Open the Browser Trial Experience](https://hyvoid.github.io/Residential-Construction-Estimating/) — explore a representative takeoff-to-dashboard flow in your browser: enter quantities and rates, adjust the waste and sales-tax rules, and see the cost build-up and KPI dashboard respond. *(No signup.)* This experience demonstrates the problem-solving process only; it is **not** an additional edition and does not include the full analysis capabilities of the Excel workbook.

**Use the Excel workbench:** [Get Free Core or compare the Full Version on Theseus Workshop](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating) — the workbook holds the complete 16-division model, bid comparison, budget control and, in the Full Version, the pricing, proposal, change-order, cash-flow, scenario, converter and pricebook sheets.

**Alternative access route — Google Sheets copy of Free Core (not a separate edition):**
If the store checkout is not convenient, leave your **email address** (you may write `name [at] domain.com`, and delete the comment after you receive the link) and this repository name (`residential-boq-template`) in [GitHub Discussions](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions). We will send a free **Google Sheets** download link within **24 hours**. Some dynamic-array formulas may behave differently outside desktop Excel, so use the `.xlsx` in Microsoft 365 for the full automated behavior.

---

## What It Helps You Track

### Core estimating and cost control (Free Core & Full Version)

| User question / problem | What the workbook handles | Result or decision supported |
|---|---|---|
| *What will this build really cost once waste and sales tax are included?* | Raw blueprint quantity × (1 + waste %) × unit rate; **sales tax is applied to materials only**; labour and equipment/sub are kept separate. | An auditable cost per line (`Material Cost`, `Labour Cost`, `Equip/Sub Cost`, `Total Item Cost`) in `02_BOQ_Takeoff`. |
| *Where does the money sit across the trades?* | Every line rolls into the 16 CSI divisions with a cost share and cost per square foot. | A division table (`03`) and a Top 3 cost-driver ranking on the dashboard. |
| *Is the cheapest subcontractor bid a bargain or a trap?* | Up to 3 quotes per division are compared with your own bottom-up estimate. | Lowest quote, lowest vendor, `$` and `%` variance, with `N/A` when there is nothing comparable (`04`). |
| *Is any trade running over budget — and is it too late to fix it?* | Estimated baseline, approved budget and actual spend side by side per division. | `OVER BUDGET` / `OK` per trade and a budget-variance chart (`05`, `06`). |
| *What is my all-in number and my `$/sq ft` benchmark?* | Contingency reserve and gross floor area applied to the roll-up. | Total Estimate, Contingency, Grand Total and `$/sq ft` (`06`). |
| *Is a bad line quietly breaking the total?* | Division dropdown, numeric-only quantity and rate fields, blank-waste inheritance. | Orphan or mistyped lines are prevented at entry (see validation rules). |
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

*Browser trial:* you can rehearse steps 3 and 5 in the [Browser Trial Experience](https://hyvoid.github.io/Residential-Construction-Estimating/); steps 1, 2 and 4 and everything below run in the Excel workbook.

### Extended workflow (Full Version only)

6. **Build your pricebook and quantities (`13`, `12`).** Save your standard items once; use the converters to turn room dimensions into purchase quantities and paste them into `02`.
7. **Price the job (`07_Pricing_Markup`).** Enter overhead, choose the pricing mode (target gross margin, target net margin or manual markup) and read the break-even price, contract price and profit status. Fill in the company, client, validity, payment terms and exclusions in section 7.
8. **Issue the proposal (`08_Client_Proposal`).** Press `Ctrl + P` and save as PDF. Send the PDF, not the workbook.
9. **Log every change (`09`, `09b`).** Record each change order before work starts; set `Approved` only after the owner signs the one-page form. Approved changes update the revised contract value, `05` and `10`.
10. **Plan and monitor cash (`10_Draw_Schedule_CashFlow`).** Tick which milestone(s) each division bills in; record billed, collected and paid-out amounts; act on `CASH FLOW NEGATIVE`.
11. **Negotiate with options (`11_Scenario_VE_Simulator`).** Compare Good / Better / Best, untick optional items to bring the price under the client's or lender's limit, and stress-test material prices.

---

## The Business Logic & Methodology

Residential estimating follows industry laws that experienced estimators take for granted and newcomers usually learn by paying for them. The workbook turns each one into a visible, traceable calculation.

### Four blind spots the Free Core closes

**1. The "Blueprint vs. Checkout Register" gap (a hidden 13.4% material leak).**
Measuring `1,000 sq ft` of flooring at `$4.00` and budgeting `$4,000` ignores cutting waste (`5%–15%`) and the sales tax charged on the *entire purchased quantity*. At `5%` waste and `8%` tax the supply-house bill is `1,000 × 1.05 × $4.00 × 1.08 = $4,536`. On `$100,000` of materials that silent `13.4%` is `$13,400`. `02_BOQ_Takeoff` applies the waste factor (global or per line) and taxes **materials only**, keeping labour and equipment/sub separate.

**2. The blind lump-sum quote.**
With no bottom-up baseline you cannot tell whether the lowest bid is a bargain or has left scope out. If your own estimate for a trade is `$42,000`, a `$38,000` bid is `-9.5%` (audit for missing scope), while `$48,500` is `+$6,500 (+15.5%)`. `04_Subcontractor_Comparison` shows this automatically.

**3. The 80/20 trade concentration.**
On most residential builds, three divisions — typically Framing, Concrete/Foundation and MEP — carry about half or more of the hard cost. A small miss there outweighs deep cuts to finishes. `06_Dashboard` ranks the **Top 3 cost-driving divisions**.

**4. The shoebox-receipt post-mortem.**
Overruns found in month 6 cannot be recovered; overruns found in month 1 can. `05_Budget_Cost_Control` keeps estimate, approved budget and actual spend side by side and flags `OVER BUDGET` the moment a trade exceeds its budget.

### One-minute worked example

A `2,000 sq ft` house with `5%` waste, `10%` contingency and `8%` sales tax. One flooring line: `Base Qty 1,000 sq ft`, Material `$4.00`, Labour `$2.50`, Equip/Sub `$0.50`, waste left blank (inherits `5%`).

```text
1. Adjusted purchase quantity : 1,000 × (1 + 5%)           = 1,050 sq ft
2. Taxed material cost        : 1,050 × $4.00 × (1 + 8%)   = $4,536
3. Labour (no tax)            : 1,050 × $2.50              = $2,625
4. Equip / Sub                : 1,050 × $0.50              = $525
-------------------------------------------------------------------
   Total line cost            : $4,536 + $2,625 + $525     = $7,686
```

Across all divisions, suppose hard costs total `$300,000`: contingency `$30,000`, Grand Total `$330,000`, benchmark `$330,000 ÷ 2,000 = $165 / sq ft`.

### Four more blind spots the Full Version addresses

**5. Markup is not margin — and overhead is paid out of the difference.**
A markup of `20%` earns a gross margin of only `16.7%`:

```text
Gross Margin = Markup ÷ (1 + Markup)        Markup = Margin ÷ (1 − Margin)
```

Insurance, permits, truck and fuel, dumpsters, site supervision and temporary facilities are then paid out of that gross profit. `07_Pricing_Markup` applies markup to the cost base, subtracts overhead to show **net profit**, reports the break-even price, and can solve for the markup needed to reach a **target net margin**:

```text
Markup for target net margin n = (Overhead + n × Cost Base) ÷ (Cost Base × (1 − n))
```

**6. Scope creep is paid for by the contractor unless it is written down.**
Every change is logged with an internal cost and a client charge (cost × `1 + change-order fee %`), approved only after the owner signs, and then flows automatically into the **Revised Contract Value** and each division's **Revised Approved Budget**. A change that is still pending after 30 days is flagged.

**7. Profitable on paper, short of cash in practice.**
Crews and suppliers are paid before the owner or bank pays you. `10_Draw_Schedule_CashFlow` splits each division's contract value across the milestones you tick, tracks billed, collected and paid-out amounts, and calls `CASH FLOW NEGATIVE` as soon as cash paid out exceeds cash collected plus your opening float. The forecast block shows the peak funding you must carry before each draw arrives.

**8. Over-budget bids are fixed by options, not by giving away profit.**
`11_Scenario_VE_Simulator` prices every cost change with the active markup, so margin percentage is preserved. Optional items are ranked by *savings per unit of owner importance* so you drop the cheapest-to-lose features first, and the sheet shows how much profit that protects compared with a straight discount.

### Compared with a blank spreadsheet

| Challenge | Typical blank-sheet risk | This workbook |
|---|---|---|
| Waste math | Hard-coded `=1000*1.05` is impossible to audit or change globally. | Net blueprint quantity only; blank waste inherits the global default, overrides are per line. |
| Tax vs. labour | Tax forgotten, or applied to labour and rentals. | Material-only tax; labour and equipment/sub never taxed by the model. |
| Division roll-ups | Inserted rows break `=SUM(D2:D50)`. | `SUMIFS` by division over the whole takeoff range. |
| Bid leveling | Quotes sit in e-mail with no baseline. | Three quotes per division against your own estimate, with an explicit `N/A` for missing data. |
| Budget vs. actual | Receipts live elsewhere. | Estimate, budget and actual per division, with live status. |
| Client presentation | A 400-row cost table, or an Excel screenshot that exposes your cost. | *(Full Version)* A PDF proposal that shows only client prices. |

### Control points built into the logic

- **Single source of truth:** `02_BOQ_Takeoff` feeds every downstream sheet; there is no second copy of any quantity.
- **No fake zeros:** where a comparison is impossible (no quote, no estimate), the cell shows `N/A` / `#N/A` in grey and charts skip the point rather than drawing a zero.
- **Blank when empty:** if the BOQ is cleared, cost outputs display blank instead of `$0` or `#DIV/0!`.
- **Rounded client prices:** in the Full Version, each division's client price is rounded to whole dollars and the proposal total is the sum of those displayed lines, so the printed numbers always add up.

---

## Who Uses It, Where It Applies & Honest Boundaries

**Who uses it**

- **First-time owner-builders and self-build homeowners** — a lender-ready 16-division budget with realistic `$/sq ft` benchmarks and a contingency reserve before buying land or meeting a loan officer.
- **Small general contractors and custom home builders** — standardized bids, protected margin, repeatable estimates in under an hour; *(Full Version)* priced proposals, change orders and draw schedules.
- **Home remodelers and handyman businesses** — kitchen, bath, basement and addition jobs where demolition waste, owner upgrades and allowances need strict control.
- **House flippers and real-estate investors (BRRRR / fix-and-flip)** — underwrite a rehab scope with real taxed material costs and labour rates before making an offer; *(Full Version)* lay out hard-money draw milestones.
- **Junior estimators and specialty subcontractors** — consistent order quantities and crew-cost build-ups across bid revisions.

**Where it applies**

- Single-family residential new construction, additions and remodels organized by the 16 CSI MasterFormat divisions in `00_Parameters`.
- One project per workbook, up to 46 takeoff lines.
- US-style pricing conventions: sales tax on materials, `sq ft`, cubic yards, 4×8 sheet goods.

**Out of scope**

- Multi-user cloud collaboration, double-entry accounting (e.g. QuickBooks), payroll, and critical-path or Gantt scheduling.
- Commercial, civil or multi-building projects with thousands of BOQ lines.

**Honest boundaries — what a spreadsheet cannot do for you**

1. *Takeoff sign-off:* the workbook records your quantities; a person must verify the measurements before lumber or concrete is ordered.
2. *Drawing revision control:* keeping everyone on the latest plan set is a process, not a column.
3. *Like-for-like subcontractor scopes:* variance is flagged instantly, but Sub A and Sub B must still be bidding the same written scope.
4. *(Full Version)* Proposal terms, exclusions and change-order wording are **generic starting text** and not legal advice; have them reviewed against your local requirements.
5. *(Full Version)* The draw schedule is a planning aid, not a lender-certified document; the quantity converters are rules of thumb; commodity-exposure shares and sample prices in the Full Version are placeholders to replace with your own.

### Bundled `Sample_Data_Pack.xlsx` (Full Version)

`Sample_Data_Pack.xlsx` is delivered with the **Full Version**. It contains small, paste-ready demonstration data that makes the workbook show each alert combination and exercises the formulas with awkward input. It is designed for the Full Version's sheets and is useful both for testing and for product demos.

- **Seven scenarios (`S1`–`S7`)** plus a reset sheet (`S0`): a healthy project; cost overruns rescued by change orders; a thin-margin overhead trap; a cash squeeze with aged receivables; an over-budget plan fixed with value engineering; mixed subcontractor quotes on bid day; and an edge-case stress set (unknown or missing item codes, quotes with no BOQ line, spend with no budget, a mistyped division, zero markup, an unmapped division).
- **Variants** that flip a single input to show cause and effect (rejecting a change order, switching to target net margin, applying the value-engineering cuts).
- **`Control_Panel`** (single cells to type), **`Scenario_Guide`** (what to paste and what you should see), **`Coverage_Map`** (which alert fires in which scenario) and **`Findings`** (weak spots found during testing).
- Dates use `=TODAY()-n` so an "invoice outstanding 75 days" stays 75 days old whenever you open it.

---

<details>
<summary><strong>Technical Details: architecture, formulas, validation rules, compatibility & limits</strong></summary>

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

### Sample_Data_Pack.xlsx Structure

`README`, `Scenario_Guide`, `Control_Panel`, `Coverage_Map`, `Findings`, `S0_Reset`, then one sheet per scenario (`S1`–`S7`). Each block prints its exact paste address; use **Paste Special → Formulas** so your formatting is kept. `S1` is the full baseline; the other scenarios list only the blocks that differ, so paste `S1` first for a clean slate.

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

This workbook is maintained and improved through practical use and user feedback. Use the routes below so reproducible defects stay separate from workflow questions and ideas.

- **Questions & workflow fit:** [Ask a question](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) *(to request the Free Core Google Sheets link within 24 hours, include your email address and this repository name, `residential-boq-template`)*
- **Ideas & improvements:** [Suggest an improvement](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug:** [Open the bug-report form](https://github.com/HyVoid/residential-boq-template/issues/new?template=bug-report.yml) — include the edition (Free Core or Full Version), workbook version, sheet name, Excel version, expected vs. actual result and steps to reproduce.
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

## Follow Theseus Workshop

Optional: follow the publisher beyond this product.

- **Brand Journal:** [Learn our magic](https://blog.theseusworkshop.com/)
- **Email subscription:** [SUBSCRIBE to Our latest updates](https://theseusworkshop.com/subscribe)
- **Our store:** [Visit us for more tools and Free Cool things](https://theseusworkshop.com/)

---

## License

### Free Core, Browser Trial Experience & Documentation — Apache License 2.0

The **Free Core** spreadsheet (`00_Parameters` through `06_Dashboard`), the **source code of the Browser Trial Experience**, and all **documentation** in this repository are released under the **Apache License 2.0**. See the [`LICENSE`](LICENSE) file for the full text.

### Full Version & `Sample_Data_Pack.xlsx` — Commercial License

The **Full Version** workbook — including the added sheets `07_Pricing_Markup`, `08_Client_Proposal`, `09_Change_Order_Log`, `09b_CO_SignOff_Form`, `10_Draw_Schedule_CashFlow`, `11_Scenario_VE_Simulator`, `12_Takeoff_Converters` and `13_Master_Pricebook`, and the integrations they add to the core sheets — and the bundled **`Sample_Data_Pack.xlsx`** are commercial products licensed under the terms stated on the [Theseus Workshop product page](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating). They are **not** covered by the Apache License 2.0. Buying the Full Version does not limit your Apache 2.0 rights to the Free Core files.

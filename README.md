

# Free Residential Construction Estimating Excel Template: Home Building Cost Calculator, Material Takeoff (BOQ) & Job Costing Spreadsheet

<img width="2880" height="1428" alt="image" src="https://github.com/user-attachments/assets/3b3dc2a3-b7df-4a29-9644-4d9a86b9a5fa" />

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Editions](https://img.shields.io/badge/Editions-Free%20Core%20(%240)%20%2B%20Optional%20Pro-brightgreen.svg)](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
[![Platform](https://img.shields.io/badge/Platform-Web%20Browser%20%2B%20Excel%20365%20%2F%202021%2B-informational.svg)](#)
[![Standard](https://img.shields.io/badge/Structure-16%20CSI%20Divisions-orange.svg)](#)
[![Skill Level](https://img.shields.io/badge/Skill%20Level-Beginner%20Friendly%20%2F%20Zero%20Formulas-success.svg)](#)

A **free residential construction estimating Excel template** and **interactive browser-based home building cost calculator** designed to put professional-grade construction economics into the hands of everyday builders—**first-time owner-builders, small general contractors, home remodelers, and house flippers**—without requiring a quantity surveying background or `$500+/month` enterprise software.

Built around a single **Master BOQ (Single Source of Truth)** and structured across the industry-standard **16 CSI MasterFormat divisions**, this ready-to-use **material takeoff (BOQ) and job costing spreadsheet** connects one continuous workflow—**`Takeoff → Waste Adjustment → Cost Build-Up → Division Summary → Subcontractor Comparison → Budget Control`**—so you get an accurate **cost per square foot (`$/sq ft`) budget** with zero formula writing and zero VBA macros.

> **Why We Built It This Way — Complete Core Decisions for Free, Optional Convenience When You Want It:**
> Most free estimating spreadsheets fail because they are either crippled teasers or a pile of disconnected calculators stitched together manually. We intentionally designed the **7-sheet Free Core Edition** as a lean, disciplined estimating and cost-control tool—not a bloated pseudo-ERP—and kept the entire core decision engine unlocked at **`$0`**:
> - **Free Core Edition (`$0` Forever — 7 Sheets):** Everything you need to build a traceable 16-division takeoff, calculate true internal hard costs, audit subcontractor bids, and catch trade overruns early—with zero trial limits or hidden math.
> - **Pro Contractor Edition (Optional One-Time Upgrade — 14 Sheets):** Built on the exact same 7-sheet core engine on the same page, adding 5 optional workflow conveniences (client-ready PDF proposals, signable change orders, lender milestone draw schedules, Good/Better/Best budget sandboxes, and takeoff converters + a reusable pricebook) if you want to save hours on client deliverables and repeat bids.<img width="2880" height="1428" alt="image" src="https://github.com/user-attachments/assets/9981d2a7-d5f8-4367-9def-cc875c59569e" />


### Quick Access: Test Online or Get the Free Workbook

- 🌐 [**Launch the Free Web-Based Home Building Cost Calculator (Instant Browser Tool — No Signup)**](https://hyvoid.github.io/Residential-Construction-Estimating/)
  *Test live material takeoffs, adjust waste and tax rules, and explore the executive construction KPI dashboard directly in your browser.*
- 📥 [**Get the Free Core Edition (`$0`) — or Choose the Optional Pro Edition on Theseus Workshop (`.xlsx`)**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
  *You are always welcome to grab this free tool directly from our storefront at **`$0`** (or freely pick the optional Pro Contractor Edition on the exact same page).*
- 💬 [**Storefront Not Convenient? Request a Free Google Sheet Download Link (Within 24 Hours)**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
  *If downloading through our storefront isn't convenient for you, simply leave your **email address** (you can write `name [at] domain.com` or delete your comment after receiving the link) and **this repository name** (`residential-boq-template`) in our **GitHub Discussions**, and we will send you a free Google Sheet download link within **24 hours**. (For full automated Excel 365 dynamic-array formula behavior, we still recommend downloading the `.xlsx` file and opening it in desktop Microsoft Excel 365 or Excel 2021+.)*

---

## Construction Estimating 101: The 4 Industry Blind Spots That Catch Beginners (And How This Sheet Solves Them)

Most owner-builders, new remodelers, and small contractors do not lose money because they struggle with basic arithmetic. They lose money because residential construction follows **four structural industry laws** that experienced estimators take for granted—but newcomers usually only discover after paying for them out of pocket.

Our goal is to translate that professional industry intuition into a transparent, everyday Excel tool so anyone can sit across from lenders, clients, and subcontractors with clear numbers from day one:

### 1. The "Blueprint vs. Checkout Register" Blind Spot (The Hidden 13.4% Material Leak)
- **The Beginner Mistake:** Measuring `1,000 sq ft` of flooring on a floor plan, multiplying by `$4.00/sq ft`, and budgeting `$4,000`.
- **The Industry Law:** In physical construction, materials get sawed, trimmed, and broken (`5%–15%` cutting waste), and the supply house charges local sales tax (`6%–10%`) on the *entire purchased material quantity*—not the net blueprint area. Meanwhile, crew labor is typically taxed differently (or tax-exempt) depending on jurisdiction.
- **The Real Impact:** With a standard `5%` waste factor and `8%` sales tax, your actual supply house bill is `$4,536` (`1,000 * 1.05 * $4.00 * 1.08`), not `$4,000`. **That is an invisible 13.4% leak before a single hammer swings.** Across `$100,000` of materials, forgetting compound waste-and-tax math silently erases `$13,400` of profit or personal savings.
- **How This Sheet Protects You:** Enter only your raw blueprint quantity (`Base Qty`) and shelf unit prices. `02_BOQ_Takeoff` automatically applies global or item-level waste factors, taxes **materials only**, and keeps labor and equipment/subcontract rates cleanly separated—with optional Drawing Ref and Location fields so every number stays traceable.

### 2. The "Blind Lump-Sum Quote" Trap (Overpaying in Peak Season vs. Lowball Change-Order Bait)
- **The Beginner Mistake:** Collecting three lump-sum subcontractor quotes (`$38,000`, `$48,500`, `$52,000`) and blindly picking the cheapest one—or picking the middle one and hoping for the best.
- **The Industry Law:** Without your own bottom-up internal baseline, you cannot tell whether the cheapest bidder is a bargain or a trap (leaving out rough-in valves, fixtures, or haul-away fees to hit you with `$12,000` in mandatory change orders mid-build)—nor whether all three quotes are padded by `20%` during busy building season.
- **How This Sheet Protects You:** Because your takeoff builds an independent, fully taxed baseline per trade (say, `$42,000`), pasting `Sub A`, `Sub B`, and `Sub C` into `04_Subcontractor_Comparison` immediately exposes the truth: `$38,000` is `-9.5%` under baseline (*red flag: audit for missing scope!*), while `$48,500` carries a `+$6,500 (+15.5%)` premium. You negotiate with objective data instead of guesswork.

### 3. The "80/20 Trade Concentration" Law (Negotiating the Wrong Line Items)
- **The Beginner Mistake:** Treating all line items equally—spending days hunting for a `$300` discount on bathroom faucets or paint while glazing over structural unit rates.
- **The Industry Law:** Across almost every residential build (`1,500–2,200+ sq ft`), **just 3 of the 16 CSI building divisions (typically Framing, Concrete/Foundation, and MEP—Mechanical, Electrical, Plumbing) consume 50% to 65% of your total hard cost.** A tiny `5%` estimating miss in framing wipes out more cash than cutting your lighting budget in half.
- **How This Sheet Protects You:** `06_Dashboard` automatically ranks your **Top 3 Cost-Driving Divisions** by dollar share and **`$/sq ft`**. In under 60 seconds, you see exactly which three trades determine whether your project stays on budget—so you focus your negotiation energy where the real money sits.

### 4. The "Shoebox Receipt Post-Mortem" Blind Spot (Discovering Overruns Too Late)
- **The Beginner Mistake:** Building an estimate in one spreadsheet, then tossing supplier receipts and contractor invoices into a folder or bank feed to tally up after the job finishes.
- **The Industry Law:** Construction spending is sequential. If excavation and foundation run `$8,000` over budget in Month 1 and you don't notice until Month 6, that money is gone forever. If you catch it in Month 1, you still have five months to adjust downstream finishes (cabinets, tile, landscaping) and finish on budget.
- **How This Sheet Protects You:** `05_Budget_Cost_Control` keeps your **Estimated Baseline, Approved Budget, and Actual Invoices** side by side per trade in the exact same workbook. The second any trade goes `$1` over its approved allowance, an automatic `⚠️ OVER BUDGET` alert flags it immediately.

---

### See the Industry Logic in Action: 1-Minute Worked Example

Suppose you are estimating a **`2,000 sq ft`** residential build with **`5%` default waste**, **`10%` contingency**, and **`8%` sales tax** set once in `00_Parameters`.

You enter a single flooring line item into `02_BOQ_Takeoff`:
- **Base Qty:** `1,000 sq ft` | **Item Waste:** *(left blank -> inherits 5%)* | **Material Rate:** `$4.00` | **Labour Rate:** `$2.50` | **Equip/Sub Rate:** `$0.50`

The workbook automatically executes the full commercial build-up:

```text
1. Adjusted Purchase Qty : 1,000 * (1 + 5%)             = 1,050 sq ft
2. Taxed Material Cost   : 1,050 * $4.00 * (1 + 8%)     = $4,536
3. Labour Cost (no tax)  : 1,050 * $2.50                = $2,625
4. Equip / Sub Cost      : 1,050 * $0.50                = $525
---------------------------------------------------------------------
   Total Line-Item Cost  : $4,536 + $2,625 + $525       = $7,686
```

Across all 16 divisions, suppose your base hard costs roll up to **`$300,000`**:
- **Contingency Reserve (`10%`):** `$30,000`
- **Grand Total Build Estimate:** `$330,000`
- **Project Benchmark (`$/sq ft`):** `$330,000 / 2,000 sq ft = $165 / sq ft`

Instead of staring at one mysterious lump sum, you immediately see **which trades drive the `$165/sq ft`**, the exact **Material vs. Labor vs. Equipment split**, how **subcontractor bids compare to your baseline**, and whether **live field spending is still safe**.

---

## Same Decision Workflow, Two Choices: Free Core (`$0`) vs. Optional Pro Edition

You can complete a full, bank-ready construction estimate and manage your entire project budget using the **Free Core Edition (`$0`)** alone—nothing essential is hidden or locked. For builders and operators who want extra speed, client-ready PDF formatting, or repeatable bidding automation, the **Pro Contractor Edition** extends the exact same workbook on the same storefront page:

| Commercial Need | Choice 1: Free Core Edition (`$0` Forever — 7 Sheets)<br>*Complete core decision-making, unlocked* | Choice 2: Pro Contractor Edition (Optional Upgrade — 14 Sheets)<br>*Same core engine + added automation & client-ready convenience* |
| :--- | :--- | :--- |
| **Material Takeoff, Waste, Tax & 16 CSI Costing** | ✅ **Full automated engine (`00`–`03`)** — enter blueprint quantities and unit rates to get exact taxed totals and `$/sq ft` by trade. | ➕ **Adds `12_Takeoff_Converters` & `13_Master_Pricebook`** — converts room dimensions into exact concrete, drywall, stud, and paint orders, and auto-fills unit prices via `XLOOKUP` for faster repeat bids. |
| **Pricing Bids & Presenting Quotes to Clients** | ✅ **Complete internal cost baseline (`03` & `06`)** — know your exact hard cost and contingency so you can calculate your markup and copy totals into your own proposal document. | ➕ **Adds `07_Pricing_Markup` & `08_Client_Proposal`** — allocates business overhead, converts target gross margin to exact markup automatically, and prints a clean **1-click Client PDF Proposal** with internal costs hidden. |
| **Handling Mid-Build Changes & Budget Control** | ✅ **Full trade-level tracking (`05_Budget_Cost_Control`)** — update approved budgets manually as scope changes and get instant `⚠️ OVER BUDGET` alerts on every trade. | ➕ **Adds `09_Change_Order_Log`** — logs every mid-build upgrade, prints a **1-page signable Change Order slip**, and automatically syncs approved extras into your revised contract and trade budgets. |
| **Planning Lender Funding & Project Cash** | ✅ **Clean 16-division budget summary (`06_Dashboard`)** — gives lenders and partners a transparent breakdown of hard costs, contingency, and Top 3 Cost Drivers. | ➕ **Adds `10_Draw_Schedule_CashFlow`** — maps your 16 divisions into standard bank construction milestones and triggers a live `⚠️ CASH FLOW NEGATIVE` warning if site spending outpaces collected draws. |
| **Trimming Over-Budget Plans & Negotiating Options** | ✅ **Full quote auditing (`04_Subcontractor_Comparison`)** — level up to 3 vendor bids per trade and adjust quantities or rates directly in your takeoff to hit your target budget. | ➕ **Adds `11_Scenario_VE_Simulator`** — builds side-by-side **Good / Better / Best** finish tiers, lets you toggle upgrades with Excel checkboxes against a target ceiling, and runs material inflation stress tests (`+10% / +20%`). |

> 👉 [**Get Free Core (`$0`) or Choose Optional Pro on Theseus Workshop**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating) — *Start with the `$0` Free Core Edition for as long as you like; upgrade to Pro only if the extra workflow convenience saves you time on your projects. Prefer not to use the storefront? Leave your email + `residential-boq-template` in [GitHub Discussions](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) for a free Google Sheet link within 24 hours.*

---

## Why Blank Spreadsheets Break vs. What This Template Automates

Many beginners start with a blank Excel sheet or a basic 3-column table—only to lose thousands when a static `=SUM()` range misses newly inserted rows or sales tax gets applied unevenly:

| Construction Budgeting Challenge | Typical DIY / Blank Spreadsheet Risk | This Automated 16-Division Excel Template |
| :--- | :--- | :--- |
| **Material Takeoff (QTO) & Waste Math** | Hardcoding `=1000*1.05` inside cells makes lumberyard orders impossible to audit or update globally. | Enter only net blueprint quantities (`Base Qty`). Blank waste cells automatically inherit your global default from `00_Parameters`, while letting you override specific trades (`10%–15%`) cleanly. |
| **Sales Tax vs. Labor Cost Separation** | Forgetting local sales tax (`6%–10%` loss) or accidentally taxing labor and equipment rentals. | Separates **Taxed Material Cost**, **Labor Cost**, and **Equipment/Sub Cost** automatically across every row of the BOQ. |
| **16 CSI MasterFormat Division Roll-Ups** | Inserting new rows breaks static `=SUM(D2:D50)` ranges, silently dropping items from your bid total. | Dynamic `SUMIFS` spill architecture automatically rolls unlimited line items into **16 standard residential trades** and calculates **trade `$/sq ft`**—never drag or repair a formula. |
| **Subcontractor Bid Leveling** | Vendor PDFs sit in email threads with no apples-to-apples comparison against your baseline. | `04_Subcontractor_Comparison` benchmarks `Sub A`, `Sub B`, and `Sub C` against your internal division estimate, auto-flagging the **lowest bidder, winning price, and `$` / `%` variance**. |
| **Budget vs. Actual Job Costing** | Receipts live in a separate notebook or bank app, disconnected from original trade budgets. | `05_Budget_Cost_Control` aligns **Estimated Baseline, Approved Budget, and Actual Spend** by trade, triggering instant `⚠️ OVER BUDGET` or `✅ OK` status signals. |
| **Lender, Investor & Client Presentations** | Handing a bank loan officer or homeowner a messy 400-row table slows approvals and kills confidence. | `06_Dashboard` rolls everything into one crisp executive view—and the optional **Pro** edition adds a formatted, client-ready PDF proposal sheet that hides your internal costs completely. |

---

## Who This Is Built For & Honest Boundaries

You don't need enterprise construction software (like Procore or Buildertrend) or an accounting background to run disciplined numbers and feel confident sitting across from banks, clients, and subcontractors:

- **First-Time Owner-Builders & Self-Build Homeowners:** Build a lender-ready **16-division home construction budget** (`1,500–2,200+ sq ft`) with realistic `$/sq ft` benchmarks and contingency reserves before buying land or sitting down with a construction loan officer.
- **Small General Contractors (GCs) & Custom Home Builders:** Standardize bids, protect overhead and gross margins during peak bidding season, and produce clear, repeatable estimates in under an hour.
- **Home Remodelers & Handyman Businesses:** Estimate kitchen, bath, basement, and addition projects where higher demolition waste (`10%–15%`), client upgrades, and finish allowances demand strict control—without monthly SaaS subscriptions.
- **House Flippers & Real Estate Investors (BRRRR / Fix-and-Flip):** Underwrite rehab scopes of work (SOW) accurately before making an offer, ensuring your Maximum Allowable Offer (MAO) accounts for real taxed material costs, labor rates, and draw milestones.
- **Specialty Subcontractors & Junior Estimators (Framing, Concrete, Roofing, Drywall, MEP):** Calculate exact supply house order quantities, crew labor costs, and equipment burdens consistently across every bid revision.

### Honest Scope & Management Boundaries (What Excel Solves vs. What It Cannot)

We believe a good tool is honest about its limits. This workbook is intentionally designed as a **lightweight estimating and cost-control tool**—not a heavy construction ERP:

- **What this Excel workbook solves automatically:** Standardized 16-CSI BOQ structure, traceable takeoff records, item-level waste & material-only tax math, Material/Labor/Equipment cost splits, division aggregation, internal baseline vs. subcontractor bid comparison, and live budget-vs.-actual tracking.
- **3 things no spreadsheet can fix for you (these require your management process):**
  1. *Takeoff sign-off accountability* — Excel records your quantities, but a human still must verify blueprint measurements before ordering lumber or concrete.
  2. *Drawing revision governance* — Keeping everyone on the latest architectural plan set requires clear document discipline, not just extra columns.
  3. *Apples-to-apples subcontractor scoping* — Excel flags quote variance instantly, but you still need clear written scopes so Sub A and Sub B are actually bidding the same work.
- **Intentionally out of scope (to stay fast and bloat-free):** Multi-user real-time cloud collaboration, double-entry tax accounting (QuickBooks), payroll processing, and complex critical-path Gantt scheduling.

---

## 5-Step Plug-and-Play Workflow (No Excel Formulas Needed)

Every calculation engine, cross-sheet `SUMIFS` roll-up, tax multiplier, and over-budget flag is already built for you. Never write a formula or drag a cell down a column—just enter your numbers into the designated input cells:

1. **Set Your Project Rules Once (`00_Parameters`):** Enter three global numbers: **Default Waste Rate** (e.g., `5%`), **Contingency Buffer** (e.g., `10%`), and **Local Sales Tax** (e.g., `8%`).
2. **Define Project Size (`01_Project_Setup`):** Enter your project name and **Gross Floor Area (`sq ft`)** so every trade and KPI card calculates **`$/sq ft`** automatically.
3. **Enter Blueprint Measurements & Unit Rates (`02_BOQ_Takeoff`):** Pick a trade from the **16 CSI Division dropdown**, enter your net `Base Qty`, and input **Material, Labor, and Equipment unit rates**. Waste, tax, and line totals populate automatically. *(Optional in Pro: convert room dimensions in `12_Takeoff_Converters` and auto-fill unit rates from `13_Master_Pricebook`.)*
4. **Compare Bids & Track Live Spend (`03` -> `05`):**
   - Review trade totals in `03_Division_Summary`.
   - Paste up to 3 vendor quotes (`Sub A / B / C`) into `04_Subcontractor_Comparison` to spot lowball traps or padded pricing.
   - Log real supplier receipts and draws in `05_Budget_Cost_Control` to monitor `✅ OK` vs. `⚠️ OVER BUDGET` status in real time.
5. **Review Your Executive Dashboard (`06_Dashboard`):** Inspect your **Base Estimate, Contingency Reserve, Grand Total, Overall `$/Sq Ft`, and Top 3 Cost-Driving Divisions**. *(Optional in Pro: continue to Sheets `07`–`11` to lock in overhead/margin, print a branded PDF quote, track Change Orders, and build your Milestone Draw Schedule.)*

👉 [**Test the core engine live in your browser**](https://hyvoid.github.io/Residential-Construction-Estimating/) or [**get the Free Core (`$0`) or Optional Pro Edition on Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating).

---

## Under the Hood: Transparent Workbook Architecture & Audit Trail

Good financial tools shouldn't be black boxes. Whether you are a beginner who wants peace of mind that the math won't break, or an experienced estimator auditing the logic before adopting it, here is exactly how the Core 7-sheet engine works (and how the optional Pro modules extend it cleanly without VBA).

### Core 7-Sheet Data Flow (`Input -> Calculation -> Aggregation -> Comparison -> Decision`)

| Layer | Sheet | Role | Input / Automation |
| :--- | :--- | :--- | :--- |
| **Parameters** | `00_Parameters` | Global waste, contingency, tax rules & master 16 CSI Division list | Manual setup |
| **Project Setup** | `01_Project_Setup` | Project identity and Gross Floor Area (`sq ft`) | Manual input |
| **Master Data** | `02_BOQ_Takeoff` | **Single Source of Truth** for BOQ quantities, unit rates & item cost build-up | Manual input + dynamic spill formulas |
| **Analysis** | `03_Division_Summary` | Automatic roll-up by 16 CSI Divisions (`%` share & `$/sq ft`) | 100% formula-generated |
| **Comparison** | `04_Subcontractor_Comparison` | Internal baseline vs. `Sub A / B / C` quote leveling | Manual quotes + auto-variance |
| **Control** | `05_Budget_Cost_Control` | Estimated vs. Approved Budget vs. Actual Spend & alerts | Manual actuals + auto-flags |
| **Decision** | `06_Dashboard` | Executive KPIs, cost structure & Top 3 Cost Drivers | 100% formula-generated + charts |

```text
00_Parameters (Waste %, Contingency %, Sales Tax %, 16 CSI Divisions)
      |
      v
01_Project_Setup (Gross Floor Area) ----------------+
      |                                             |
      v                                             |
02_BOQ_Takeoff (Single Source of Truth)             |
      |-- Adjusted Qty & Taxed Material Cost        |
      |-- Labour Cost                               |
      |-- Equip/Sub Cost                            |
      +-- Total Item Cost                           |
      |                                             |
      v                                             v
03_Division_Summary                         05_Budget_Cost_Control
      |                                     (Approved vs. Actual Alerts)
      +----------------> 04_Subcontractor_Comparison
      |                  (Sub A / B / C Bid Leveling)
      v
06_Dashboard (Grand Total, $/Sq Ft, Top 3 Cost Drivers)
      |
      +--- [Optional Pro Convenience Extensions:
            07_Pricing_Markup -> 08_Client_Proposal,
            09_Change_Order_Log (syncs back to 05),
            10_Draw_Schedule_CashFlow, 11_Scenario_VE_Simulator,
            12_Takeoff_Converters & 13_Master_Pricebook]
```

### Protected Input vs. Formula Boundaries

`02_BOQ_Takeoff` strictly separates manual entry columns from dynamic-array formula columns (anchored in Row 5) so routine data entry cannot break downstream calculations:
- **Manual Input Columns:** `A:H` (Division, item details, Base Qty, unit, optional waste override), `J` (Material Rate), `L` (Labour Rate), `N` (Equip/Sub Rate).
- **Automated Formula Columns (Do Not Overwrite):** `I` (Adjusted Qty), `K` (Material Cost), `M` (Labour Cost), `O:P` (Equip/Sub Cost & Total Item Cost).

<details>
<summary><strong>Click to expand: Complete Excel 365 Dynamic-Array Formula Reference (Core Engine)</strong></summary>

#### Global Parameters (`00_Parameters` & `01_Project_Setup`)
- `00_Parameters!C4` = Default Waste Rate | `C5` = Contingency Rate | `C6` = Sales Tax Rate | `C7` = Currency Symbol | `E4:E19` = Master Division List
- `01_Project_Setup!C6` = Gross Floor Area (master denominator for `$/sq ft`)

#### BOQ Line-Item Engine (`02_BOQ_Takeoff`, anchored in Row 5)

**Adjusted Qty — `I5`**
```excel
=IF(F5:F1000="","",
   F5:F1000*(1+IF(ISNUMBER(H5:H1000),
                  H5:H1000,
                  '00_Parameters'!$C$4)))
```

**Material Cost (Taxed) — `K5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*J5:J1000*(1+'00_Parameters'!$C$6))
```

**Labour Cost — `M5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*L5:L1000)
```

**Equip/Sub Cost — `O5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*N5:N1000)
```

**Total Item Cost — `P5`**
```excel
=IF(F5:F1000="","",
   K5:K1000+M5:M1000+O5:O1000)
```

#### Division Aggregation (`03_Division_Summary`)

**Division List — `A4`**
```excel
='00_Parameters'!E4:E19
```

**Material, Labour, Equip/Sub & Total Cost — `B4`**
```excel
=BYROW(A4#,LAMBDA(d,
    HSTACK(
        SUMIFS('02_BOQ_Takeoff'!K5:K1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!M5:M1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!O5:O1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!P5:P1000,'02_BOQ_Takeoff'!A5:A1000,d)
    )
))
```

**Cost Share & Cost / sq ft — `F4`**
```excel
=HSTACK(
    INDEX(B4#,,4)/SUM(INDEX(B4#,,4)),
    INDEX(B4#,,4)/'01_Project_Setup'!$C$6
)
```

#### Bid Leveling & Cost Control (`04_Subcontractor_Comparison` & `05_Budget_Cost_Control`)

**Internal Estimate (`04!B4`):** `='03_Division_Summary'!E4#`

**Lowest Quote & Winning Vendor (`04!F4`)**
```excel
=BYROW(C4:E19,LAMBDA(row,
    LET(
        minVal,MIN(row),
        vendor,XLOOKUP(minVal,row,$C$3:$E$3,"N/A"),
        HSTACK(minVal,vendor)
    )
))
```

**Variance vs. Baseline & Variance % (`04!H4`)**
```excel
=HSTACK(F4#-B4#, (F4#-B4#)/B4#)
```

**Budget Variance & Over-Budget Alert (`05!E4`)**
```excel
=HSTACK(
    D4:D19-C4:C19,
    IF(D4:D19>C4:C19,"⚠️ OVER BUDGET","✅ OK")
)
```

#### Executive Dashboard (`06_Dashboard`)
- **Total Base Estimate:** `=SUM('03_Division_Summary'!E4#)`
- **Contingency Reserve:** `=B4*'00_Parameters'!$C$5`
- **Grand Total Estimate:** `=B4+B5`
- **Project Cost / sq ft:** `=B6/'01_Project_Setup'!$C$6`
- **Top 3 Cost-Driving Divisions:**
```excel
=CHOOSEROWS(SORT('03_Division_Summary'!A4:E19,5,-1),1,2,3)
```

</details>

<details>
<summary><strong>Click to expand: Data Validation Rules & Cross-Sheet Traceability</strong></summary>

| Field | Validation Rule | Why It Matters |
| :--- | :--- | :--- |
| `00_Parameters!C4:C6` | Percentage values (`Waste`, `Contingency`, `Sales Tax`) | Drives adjusted quantities, material tax, and grand total reserve |
| `00_Parameters!E4:E19` | Controlled master Division list | Ensures exact matching for `SUMIFS` division roll-ups |
| `01_Project_Setup!C6` | Positive numeric Gross Floor Area | Required denominator for valid `$/sq ft` metrics |
| `02_BOQ_Takeoff!A:A` | Select from master Division dropdown | Prevents orphan line items missing from `03_Division_Summary` |
| `02_BOQ_Takeoff!F:F` & `G:G` | Numeric `Base Qty` kept separate from text `Unit` | Prevents entries like `"1500 sq ft"` from breaking math |
| `02_BOQ_Takeoff!H:H` | Blank or numeric percentage | Blank cells cleanly inherit the global default waste rate |
| `02_BOQ_Takeoff!J, L, N` | Numeric unit rates (`Material`, `Labour`, `Equip/Sub`) | Required for accurate cost build-up |
| `04!C:E` & `05!C:D` | Numeric quotes, approved budgets, and actual spend | Ensures accurate lowest-bid detection and variance alerts |
| Dynamic Spill Ranges | Keep cells below Row 5 clear in formula columns | Prevents `#SPILL!` errors |

#### Cross-Sheet Parameter Traceability
```text
00_Parameters!C4      -> 02_BOQ_Takeoff!I5        (Default Waste Rate -> Adjusted Qty)
00_Parameters!C5      -> 06_Dashboard!B5          (Contingency Rate   -> Contingency Reserve)
00_Parameters!C6      -> 02_BOQ_Takeoff!K5        (Sales Tax Rate     -> Taxed Material Cost)
00_Parameters!E4:E19  -> 03_Division_Summary!A4   (Master Divisions   -> Division Aggregation)
01_Project_Setup!C6   -> 03_Division_Summary!G4   (Gross Area         -> Trade $/sq ft)
01_Project_Setup!C6   -> 06_Dashboard!B7          (Gross Area         -> Project $/sq ft)
```

</details>

### Operating & Compatibility Notes
- **Recommended Environment:** Microsoft 365 or Excel 2021+ (Windows or Mac) with Dynamic Arrays and `Automatic` calculation enabled. *(Note: Interactive Checkboxes in optional Pro Sheet `11_Scenario_VE_Simulator` require Microsoft 365, with clean `TRUE/FALSE` toggle compatibility in Excel 2021+.)*
- **No VBA / No Macros:** 100% native Excel formulas—no security warnings, no macro-blocking headaches.
- **Capacity:** Smooth performance up to **10,000 BOQ rows** (typical residential projects use `200–1,000` rows).
- **Quick Troubleshooting (`#SPILL!`):** Simply clear any stray text or spaces blocking the automated output columns below Row 5.
- **Latest Releases:** Check the repository's **Releases** tab for version history, Core refinements, and newly launched Pro modules.

---

## About Theseus Workshop & Expand Your Construction Decision Workflow

At **Theseus Workshop**, our mission is to turn professional-level commercial and engineering knowledge into simple, affordable Excel tools that everyday builders, small business owners, and independent operators can actually use—without paying thousands of dollars a year for bloated software features they never touch.

Start with our **Free Core Edition (`$0`)** for complete internal cost control, pick up the optional **Pro Contractor Edition** whenever you want added client-facing convenience, and explore the rest of our **plug-and-play construction workflow library** as your projects evolve:

### 🏗️ Construction Commercial Workflow Suite (Next Steps for Growing Projects)

- **Pre-Construction & Detailed Takeoffs**
  - [**construction-estimating**](https://github.com/HyVoid/construction-estimating) — *What will this tender scope cost under current assumptions?* Standardize construction tender estimating and convert finished bids into a reusable historical cost library.
  - [**Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — *How much concrete, formwork, earthwork, and rebar does the foundation actually require?* Trace every commercial foundation bid directly back to measured structural dimensions and automated Bar Bending Schedules (BBS).
  - [**tunnel-cost-estimator-boq-excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — *What will a drill-and-blast tunnel project cost under a given excavation cycle?* Model drilling, blasting, support, equipment, and labor into a complete civil BOQ.
- **Active Job Site Delivery, Billing & Cash Flow Control**
  - [**aia-construction-cost-tracker-excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — *How do estimates and tracked costs align through project delivery?* Track construction budgets against actual spend using AIA-standard billing and reporting formats.
  - [**construction-project-management-excel**](https://github.com/HyVoid/construction-project-management-excel) — *What is my true project cash position after change orders and progress draws?* Unify budgets, approved change orders, progress billing, and cash flow into one construction control framework.

<details>
<summary><strong>Other Engineering & Industrial Tools in the Theseus Workshop Collection</strong></summary>

- [**DIN-743-Shaft-Calculations**](https://github.com/HyVoid/DIN-743-Shaft-Calculations) — Apply DIN 743 shaft calculation standards directly to mechanical engineering design checks.
- [**industrial-energy-tco-calculator**](https://github.com/HyVoid/industrial-energy-tco-calculator) — Compare industrial energy options on a true useful-energy Total Cost of Ownership (TCO) basis across fuel, efficiency, and infrastructure investment.

</details>

### 🔗 Get Started Today
- 📥 [**Get Free Core (`$0`) or Choose Optional Pro on Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)
- 💬 [**Prefer Direct Delivery? Leave Your Email + Repo Name in GitHub Discussions for a Free Google Sheet Link (Within 24h)**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- 🏪 [**Browse the Complete Theseus Workshop Excel Toolkit Storefront**](https://www.theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)

---

## Questions, Feedback & Ongoing Updates

This workbook is actively maintained as part of the **Theseus Workshop** collection. If you run into a workflow gap, have a question about applying it to your project, or want to suggest an improvement for a future update:

- **Usage questions & free download requests:** [Open a discussion](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Feature ideas & workflow requests:** [Share an idea](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Release notes & workbook updates:** [Follow product updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
- **Bug reports:** Use the [**Report a bug** issue template](https://github.com/HyVoid/residential-boq-template/issues/new?template=bug-report.yml) in this repository (please include workbook version, edition, sheet name, expected vs. actual result, and reproducible steps).

### Privacy & Data Handling Notice

When opening public GitHub issues or discussions, **do not upload real client addresses, architectural blueprints, live tender documents, supplier invoices, or confidential subcontractor pricing**—please use synthetic or de-identified numbers only. *(If you choose to leave an email address in GitHub Discussions to request a 24-hour free Google Sheet link, feel free to obfuscate it as `name [at] domain.com` or edit/delete your comment once you receive the link.)* For the browser-based calculator, do not infer data retention behavior from the UI alone—use synthetic figures whenever you are unsure.

## License

The open-source Core Edition documentation and browser calculator in this repository are released under the **Apache License 2.0**. See the [`LICENSE`](LICENSE) file for the full license text.

import React from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  DashboardMetrics,
  DivisionSummaryRow,
  ProjectParameters,
  ProjectSetup,
} from '../types';
import { formatCurrency } from '../utils/calculations';
import { buildGumroadUrl } from '../utils/links';

interface ProTeaserTabProps {
  variant: 'client_quote' | 'change_orders';
  metrics: DashboardMetrics;
  divisionSummaries: DivisionSummaryRow[];
  parameters: ProjectParameters;
  projectSetup: ProjectSetup;
}

export const ProTeaserTab: React.FC<ProTeaserTabProps> = ({
  variant,
  metrics,
  divisionSummaries,
  parameters,
  projectSetup,
}) => {
  const sym = parameters.currencySymbol;
  const baseCost = metrics.totalEstimateCost > 0 ? metrics.totalEstimateCost : 285000;
  const grandTotal = metrics.grandTotalCost > 0 ? metrics.grandTotalCost : 313500;

  // True Margin vs Markup math demonstration on the user's actual estimate
  const targetRate = 0.2; // 20%
  const priceWithMarkup = baseCost * (1 + targetRate);
  const priceWithTrueMargin = baseCost / (1 - targetRate);
  const hiddenProfitLeak = priceWithTrueMargin - priceWithMarkup;

  // Sample Change Orders scaled sensibly for preview
  const sampleChangeOrders = [
    {
      id: 'CO-001',
      scope: 'Kitchen Island Waterfall Quartz & Upgraded Plumbing Trim',
      division: '09 - Interior Finishes & Trim',
      status: 'Approved',
      delta: 6450,
    },
    {
      id: 'CO-002',
      scope: 'Subsurface Rock Excavation & Additional Footing Concrete',
      division: '01 - Excavation & Earthwork',
      status: 'Approved',
      delta: 4800,
    },
    {
      id: 'CO-003',
      scope: 'Standing Seam Metal Roof Upgrade (Main Pitch)',
      division: '06 - Roofing & Waterproofing',
      status: 'Pending Client Sign-Off',
      delta: 9200,
    },
  ];

  const revisedContract = grandTotal + 6450 + 4800;
  const drawMilestones = [
    { stage: '01. Contract Deposit & Permits', pct: 0.1, status: 'Collected' },
    { stage: '02. Foundation & Slab Completion', pct: 0.2, status: 'Collected' },
    { stage: '03. Framing, Roof & Dry-In', pct: 0.25, status: 'Invoiced' },
    { stage: '04. MEP Rough-In & Inspection Pass', pct: 0.25, status: 'Scheduled' },
    { stage: '05. Final Finishes & Certificate of Occupancy', pct: 0.2, status: 'Scheduled' },
  ];

  const isQuote = variant === 'client_quote';
  const proUrl = buildGumroadUrl(isQuote ? 'demo_pro_tab_quote' : 'demo_pro_tab_co');
  const freeUrl = buildGumroadUrl(isQuote ? 'demo_pro_tab_quote_free' : 'demo_pro_tab_co_free');

  const topPreviewDivisions = divisionSummaries
    .filter((d) => d.totalCost > 0)
    .slice(0, 6);

  return (
    <div
      id={isQuote ? 'sheet-08-pro-client-quote' : 'sheet-09-pro-change-orders'}
      className="space-y-6 animate-fadeUp"
    >
      {/* Top Conversion Framing Card */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Lock className="w-3.5 h-3.5 text-[#2251FF]" />
              <span className="font-semibold text-[#1E3A5F]">Pro Contractor Edition</span>
              <span aria-hidden="true">·</span>
              <span>
                {isQuote
                  ? 'Printable Client Proposal & True Margin Engine'
                  : 'Change Order Log & Milestone Draw Schedule'}
              </span>
            </div>

            <h2
              className="font-serif font-bold text-2xl sm:text-3xl text-[#051C2C] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {isQuote
                ? 'Turn Your Internal BOQ Into a Client-Ready PDF Quote in 1 Click'
                : 'Track Every Change Order & Milestone Draw Before Cash Runs Dry'}
            </h2>

            {isQuote ? (
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                Don&apos;t confuse a 20% markup with a 20% profit margin—that single mistake quietly
                costs small builders <strong>3.3% on every contract</strong>. The Pro Edition locks
                in true gross margin math and formats a clean, bank- &amp; client-ready proposal
                without exposing your raw costs.
              </p>
            ) : (
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                Verbal mid-build scope changes and poorly timed progress draws are the #1 reason
                profitable residential jobs run out of cash. The Pro Edition ties every signed
                Change Order straight into your revised contract value, margin protection, and
                lender-ready Draw Schedule.
              </p>
            )}

            {/* Dynamic Live-Data Proof Strip */}
            {isQuote ? (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] text-slate-500">20% Markup Price</div>
                  <div className="font-mono font-bold text-sm text-slate-700 tabular-nums mt-0.5">
                    {formatCurrency(priceWithMarkup, sym)}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] text-slate-500">True 20% Gross Margin</div>
                  <div className="font-mono font-bold text-sm text-[#051C2C] tabular-nums mt-0.5">
                    {formatCurrency(priceWithTrueMargin, sym)}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80">
                  <div className="text-[11px] text-amber-800 font-medium">
                    Protected on This Estimate
                  </div>
                  <div className="font-mono font-bold text-sm text-amber-900 tabular-nums mt-0.5">
                    +{formatCurrency(hiddenProfitLeak, sym)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] text-slate-500">Original Contract Base</div>
                  <div className="font-mono font-bold text-sm text-slate-700 tabular-nums mt-0.5">
                    {formatCurrency(grandTotal, sym)}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] text-slate-500">Approved Change Orders</div>
                  <div className="font-mono font-bold text-sm text-[#2251FF] tabular-nums mt-0.5">
                    +{formatCurrency(11250, sym)}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80">
                  <div className="text-[11px] text-emerald-800 font-medium">
                    Revised Draw Contract
                  </div>
                  <div className="font-mono font-bold text-sm text-emerald-900 tabular-nums mt-0.5">
                    {formatCurrency(revisedContract, sym)}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Action Column */}
          <div className="lg:col-span-4 flex flex-col gap-3 lg:border-l lg:border-slate-200 lg:pl-6">
            <a
              id={isQuote ? 'btn-pro-teaser-quote-unlock' : 'btn-pro-teaser-co-unlock'}
              href={proUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs font-semibold text-white bg-[#2251FF] hover:bg-[#183FD6] transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Unlock All 5 Pro Modules (One-Time Payment)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Select &ldquo;Pro Contractor Edition&rdquo; on Gumroad · 30-day guarantee</span>
            </div>

            <div className="pt-2 border-t border-slate-100 text-center">
              <a
                href={freeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-600 hover:text-[#051C2C] underline underline-offset-4 transition-colors"
              >
                Just need internal cost tracking? Grab the $0 Free Core Edition instead.
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Interactive-Style Frosted Preview Sheet */}
      <section className="relative rounded-xl border border-slate-200 bg-white overflow-hidden">
        {/* Preview Sheet Chrome Bar */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2 font-mono">
            {isQuote ? (
              <FileText className="w-4 h-4 text-[#1E3A5F]" />
            ) : (
              <CalendarClock className="w-4 h-4 text-[#1E3A5F]" />
            )}
            <span className="font-semibold text-slate-700">
              {isQuote
                ? '08_Client_Proposal_PDF.xlsx (Read-Only Preview)'
                : '09_Change_Orders_&_Draw_Schedule.xlsx (Read-Only Preview)'}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            Live preview populated from your current {projectSetup.grossArea.toLocaleString()} sq ft
            estimate
          </span>
        </div>

        {/* Underlying Rendered Sheet Preview (lightly blurred/masked in lower half) */}
        <div className="relative p-6 sm:p-8 select-none">
          {isQuote ? (
            <div className="space-y-6">
              {/* Simulated Printable Proposal Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono font-bold tracking-wider uppercase text-[#1E3A5F]">
                    Construction Proposal &amp; Scope of Work
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#051C2C] mt-1">
                    {projectSetup.projectName || 'Custom Residential Build'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {projectSetup.projectAddress || 'Client Site Address'} ·{' '}
                    {projectSetup.grossArea.toLocaleString()} sq ft GFA · Prepared{' '}
                    {projectSetup.estimateDate}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-[11px] text-slate-500">
                    Client Proposal Total (20% True Margin)
                  </div>
                  <div className="font-serif font-bold text-2xl text-[#051C2C] tabular-nums">
                    {formatCurrency(priceWithTrueMargin, sym)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {formatCurrency(priceWithTrueMargin / Math.max(projectSetup.grossArea, 1), sym)}{' '}
                    / sq ft · Valid 30 Days
                  </div>
                </div>
              </div>

              {/* Good / Better / Best Tier Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    tier: 'Good · Builder Grade',
                    mult: 0.92,
                    note: 'Standard finish allowances & vinyl windows',
                  },
                  {
                    tier: 'Better · Recommended Scope',
                    mult: 1.0,
                    note: 'Exact baseline spec from your current BOQ',
                  },
                  {
                    tier: 'Best · Architectural Finish',
                    mult: 1.14,
                    note: 'Custom millwork, quartz & standing seam roof',
                  },
                ].map((opt) => (
                  <div
                    key={opt.tier}
                    className="rounded-lg border border-slate-200 p-4 bg-slate-50/60"
                  >
                    <div className="text-xs font-semibold text-[#051C2C]">{opt.tier}</div>
                    <div className="font-mono font-bold text-lg text-[#051C2C] tabular-nums mt-1">
                      {formatCurrency(priceWithTrueMargin * opt.mult, sym)}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{opt.note}</p>
                  </div>
                ))}
              </div>

              {/* Client-Safe Division Schedule (No raw unit rates exposed) */}
              <div className="overflow-x-auto opacity-65 blur-[1.2px]">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] text-slate-500 uppercase">
                      <th className="py-2.5 pr-4">CSI Trade Division</th>
                      <th className="py-2.5 px-3 text-right">Scope Share</th>
                      <th className="py-2.5 pl-3 text-right">Client Price (Margin Applied)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {topPreviewDivisions.map((div) => (
                      <tr key={div.division}>
                        <td className="py-2.5 pr-4 font-medium text-slate-800">{div.division}</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-500">
                          {(div.costShare * 100).toFixed(1)}%
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono font-semibold tabular-nums text-[#051C2C]">
                          {formatCurrency(div.totalCost / (1 - targetRate), sym)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Change Order Log Preview */}
              <div>
                <h3 className="font-serif font-bold text-base text-[#051C2C] mb-3">
                  Change Order Register &amp; Revised Margin Impact
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] text-slate-500 uppercase">
                        <th className="py-2 pr-3">CO #</th>
                        <th className="py-2 px-3">Scope Description</th>
                        <th className="py-2 px-3">Trade Division</th>
                        <th className="py-2 px-3">Status</th>
                        <th className="py-2 pl-3 text-right">Contract Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sampleChangeOrders.map((co) => (
                        <tr key={co.id}>
                          <td className="py-2.5 pr-3 font-mono font-semibold text-[#1E3A5F]">
                            {co.id}
                          </td>
                          <td className="py-2.5 px-3 text-slate-800 font-medium">{co.scope}</td>
                          <td className="py-2.5 px-3 text-slate-500">{co.division}</td>
                          <td className="py-2.5 px-3 text-slate-600">{co.status}</td>
                          <td className="py-2.5 pl-3 text-right font-mono font-semibold tabular-nums text-[#051C2C]">
                            +{formatCurrency(co.delta, sym)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Milestone Draw Schedule Preview (blurred lower layer) */}
              <div className="opacity-65 blur-[1.2px]">
                <h3 className="font-serif font-bold text-base text-[#051C2C] mb-3">
                  5-Stage Lender &amp; Client Draw Schedule
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] text-slate-500 uppercase">
                        <th className="py-2 pr-3">Milestone Stage</th>
                        <th className="py-2 px-3 text-right">Draw %</th>
                        <th className="py-2 px-3 text-right">Invoice Amount</th>
                        <th className="py-2 pl-3 text-right">Collection Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {drawMilestones.map((m) => (
                        <tr key={m.stage}>
                          <td className="py-2.5 pr-3 font-medium text-slate-800">{m.stage}</td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600">
                            {(m.pct * 100).toFixed(0)}%
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#051C2C]">
                            {formatCurrency(revisedContract * m.pct, sym)}
                          </td>
                          <td className="py-2.5 pl-3 text-right text-slate-600">{m.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Frosted Overlay Bar */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/95 to-transparent flex flex-col items-center justify-end pb-6 px-4 text-center">
            <div className="inline-flex items-center gap-2 text-xs text-slate-600 mb-3">
              <CheckCircle2 className="w-4 h-4 text-[#2251FF]" />
              <span>
                Unlocked Excel formulas · No macros required · Customize with your company logo
              </span>
            </div>
            <a
              href={proUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#051C2C] hover:bg-[#1E3A5F] transition-colors shadow-sm whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Get the Unlocked Pro Contractor Workbook</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

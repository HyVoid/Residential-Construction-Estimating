import React from 'react';
import {
  ArrowRight,
  Check,
  Database,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Sparkles,
  X,
} from 'lucide-react';
import { buildGumroadUrl } from '../utils/links';
import { formatCurrency } from '../utils/calculations';

interface ExcelExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  grossArea: number;
  grandTotalCost: number;
  boqItemCount: number;
  currencySymbol: string;
  onExportJsonBackup: () => void;
  onExportBoqCsv: () => void;
}

export const ExcelExportModal: React.FC<ExcelExportModalProps> = ({
  isOpen,
  onClose,
  projectName,
  grossArea,
  grandTotalCost,
  boqItemCount,
  currencySymbol,
  onExportJsonBackup,
  onExportBoqCsv,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="modal-excel-export"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ backgroundColor: 'rgba(5, 28, 44, 0.58)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="excel-export-modal-title"
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl border border-slate-200 overflow-hidden my-auto animate-fadeUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-white">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <FileSpreadsheet className="w-4 h-4 text-[#1E3A5F]" />
              <span className="font-semibold text-[#1E3A5F]">Microsoft Excel (.xlsx) Master Workbook</span>
              <span aria-hidden="true">·</span>
              <span>Excel 365 &amp; 2021+</span>
            </div>
            <h2
              id="excel-export-modal-title"
              className="font-serif font-bold text-xl sm:text-2xl text-[#051C2C] tracking-tight leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Save Your Estimate Permanently in Microsoft Excel
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-2xl">
              This free browser demo resets when you clear cache or switch devices. Download the
              unlocked Excel workbook to save unlimited projects, customize rates, and work offline.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Session Context Strip */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="font-semibold text-[#051C2C] truncate max-w-[240px]">
            {projectName || 'Current Estimate'}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="tabular-nums">{grossArea.toLocaleString()} sq ft</span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="tabular-nums">{boqItemCount} BOQ line items</span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="font-semibold text-[#051C2C] tabular-nums">
            Grand Total: {formatCurrency(grandTotalCost, currencySymbol)}
          </span>
        </div>

        {/* 2-Column Edition Comparison */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch bg-[#F9F9F7]">
          {/* Option A: Free Core Edition — $0 */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#051C2C]">
                    Free Core Edition
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    For internal estimating &amp; budget control
                  </p>
                </div>
                <span className="font-serif font-bold text-2xl text-[#051C2C] tabular-nums shrink-0">
                  $0
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Full 7-sheet automated BOQ, waste/tax math &amp; 16 CSI Division Dashboard
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Unlocked <code className="font-mono text-[11px]">.xlsx</code> file — unlimited
                    projects, no subscription
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Instant download via Gumroad (default $0 option pre-selected)</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-3">
              <a
                id="btn-modal-download-free"
                href={buildGumroadUrl('demo_export_modal')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#051C2C] hover:bg-[#1E3A5F] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Get the Free Excel File ($0)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
              </a>
              <p className="text-[11px] text-slate-500 text-center mt-2">
                No credit card required · Sent straight to your inbox
              </p>
            </div>
          </div>

          {/* Option B: Pro Contractor Edition */}
          <div className="bg-[#F8FAFF] rounded-xl border border-[#2251FF]/35 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-blue-100">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-serif font-bold text-lg text-[#051C2C]">
                      Pro Contractor Edition
                    </h3>
                  </div>
                  <p className="text-xs text-[#1E3A5F] mt-0.5">
                    For client quotes, true margins &amp; cash flow
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-[#2251FF] whitespace-nowrap shrink-0">
                  One-Time Buy
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
                  <span>
                    <strong>Everything in Free</strong> + 7 Client-Facing &amp; Cash-Control Sheets
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
                  <span>
                    One-Click Printable Client Proposal PDF &amp; True Gross Margin Engine
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
                  <span>
                    Change Order Log, Draw Schedule &amp; Good / Better / Best Pricer
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-3">
              <a
                id="btn-modal-upgrade-pro"
                href={buildGumroadUrl('demo_export_modal_pro')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#2251FF] hover:bg-[#183FD6] transition-colors whitespace-nowrap"
              >
                <span>Upgrade to Pro Edition</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <p className="text-[11px] text-slate-600 text-center mt-2">
                Select <strong>Pro Contractor Edition</strong> on Gumroad · 30-day guarantee
              </p>
            </div>
          </div>
        </div>

        {/* Honest Utility Footer: Local Session Export Options */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Just want a quick raw backup of your current browser entries?</span>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                onExportBoqCsv();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#2251FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export BOQ (.csv)</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <button
              onClick={() => {
                onExportJsonBackup();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#2251FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Backup Session (.json)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

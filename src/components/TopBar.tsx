import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Download,
  FileSpreadsheet,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { TabId, ProjectParameters, ProjectSetup } from '../types';
import { formatCurrency } from '../utils/formatters';
import { buildGumroadUrl } from '../utils/links';

interface TopBarProps {
  activeTab: TabId;
  onSelectTab: (tabId: TabId) => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
  projectName: string;
  projectSetup: ProjectSetup;
  parameters: ProjectParameters;
  totalEstimateCost: number;
  onOpenBulkCsv: () => void;
  onExportBackup: () => void;
  onOpenExcelExport: () => void;
}

const TAB_TITLES: Record<TabId, { sheet: string; title: string; subtitle: string }> = {
  '06_Dashboard': {
    sheet: 'SHEET 06',
    title: 'Executive Dashboard & KPI Control',
    subtitle: 'High-level commercial summary, unit benchmarks & variance alerts',
  },
  '07_Visualizer': {
    sheet: 'SHEET 07',
    title: 'Interactive Chart Studio',
    subtitle: 'Real-time multi-dimensional visualizer (Bar, Line, Pie & Area)',
  },
  '02_BOQ_Takeoff': {
    sheet: 'SHEET 02',
    title: 'Master BOQ Takeoff & Cost Estimation',
    subtitle: 'Line-by-line itemized quantities, unit rates & waste adjustments',
  },
  '03_Division_Summary': {
    sheet: 'SHEET 03',
    title: 'CSI Division Cost Summary',
    subtitle: '16 Standard MasterFormat trade divisions & cost per sq ft',
  },
  '04_Subcontractor': {
    sheet: 'SHEET 04',
    title: 'Subcontractor Bid Leveling',
    subtitle: 'Side-by-side vendor quotes vs internal baseline estimates',
  },
  '05_Budget_Cost': {
    sheet: 'SHEET 05',
    title: 'Budget vs Actual Cost Control',
    subtitle: 'Baseline budget variance tracking & real-time overspend alerts',
  },
  '01_Project_Setup': {
    sheet: 'SHEET 01',
    title: 'Project Attributes & Scope Setup',
    subtitle: 'GFA parameters, estimator credentials & revision control',
  },
  '00_Parameters': {
    sheet: 'SHEET 00',
    title: 'Global Cost Multipliers & Parameters',
    subtitle: 'Waste rates, sales taxes, risk contingencies & divisions',
  },
  '08_Pro_Client_Quote': {
    sheet: 'PRO MODULE',
    title: 'Client Quote PDF & True Margin Engine',
    subtitle: 'Printable client proposal without exposing raw internal BOQ unit costs',
  },
  '09_Pro_Change_Orders': {
    sheet: 'PRO MODULE',
    title: 'Change Orders & Milestone Draw Schedule',
    subtitle: 'Track approved scope changes, revised margin & progress draw cash flow',
  },
};

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  isSidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
  projectSetup,
  parameters,
  totalEstimateCost,
  onOpenExcelExport,
}) => {
  const currentTabInfo = TAB_TITLES[activeTab] || {
    sheet: 'ACTIVE',
    title: 'Cost Control Sheet',
    subtitle: 'Residential BOQ engine',
  };

  return (
    <header
      id="app-topbar"
      className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-xs border-b border-[#E2E2E2] transition-all"
      style={{
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
      }}
    >
      {/* Layer 1: Slim Sticky Top Utility Bar (Desktop & Tablet) */}
      <div className="hidden md:flex h-10 px-6 md:px-8 items-center justify-between gap-4 bg-[#F8F9FA] border-b border-slate-200/80 text-xs">
        <div className="flex items-center gap-2 text-slate-600 truncate">
          <span className="font-medium text-[#051C2C]">Interactive Browser Preview</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>No Signup</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="truncate">Data stays in your browser</span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <a
            id="cta-top-compare-pro"
            href={buildGumroadUrl('demo_top_pro')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:text-[#2251FF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Compare Pro Edition</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            id="cta-top-download-free"
            href={buildGumroadUrl('demo_top_free')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold text-white bg-[#051C2C] hover:bg-[#1E3A5F] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Free Excel ($0)</span>
          </a>
        </div>
      </div>

      {/* Main Workspace Header Row */}
      <div className="h-14 px-4 sm:px-6 md:px-8 flex items-center justify-between gap-3">
        {/* Left: Sidebar Toggle + Brand Tag + Current Sheet Title */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Menu Button */}
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
            aria-label="Open Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Toggle Button */}
          <button
            onClick={onToggleSidebar}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

          {/* Brand & Application indicator (displayed when sidebar collapsed or on mobile screens) */}
          <div
            className={`${
              isSidebarCollapsed ? 'flex' : 'flex lg:hidden'
            } items-center gap-2 pr-3 mr-0.5 border-r border-slate-200 flex-shrink-0`}
          >
            <div
              className="w-7 h-7 rounded-md bg-[#051C2C] text-white flex items-center justify-center font-mono text-[10px] font-bold shadow-xs flex-shrink-0"
              title="Theseus Workshop"
            >
              TW
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-slate-800 leading-tight whitespace-nowrap">
                Theseus Workshop
              </span>
              <span
                className="text-[10px] text-slate-500 leading-tight truncate max-w-[140px] sm:max-w-[220px]"
                title="Estimate Residential BOQ Costs and Control Project Budgets in Excel"
              >
                Residential BOQ Estimator
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 truncate">
            <span className="hidden sm:inline-block font-mono text-[10px] font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap shrink-0">
              {currentTabInfo.sheet}
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              /
            </span>
            <div className="flex flex-col truncate">
              <span className="font-serif font-bold text-sm sm:text-base text-[#051C2C] tracking-tight leading-tight truncate">
                {currentTabInfo.title}
              </span>
              <p className="hidden xl:block text-[11px] text-[#888888] truncate">
                {currentTabInfo.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Key Metric Summary + Action Triggers */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Real-time Project Stat Summary */}
          <div className="hidden lg:flex items-center gap-3 text-xs text-slate-600 pr-2 border-r border-slate-200">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[11px] text-[#888888]">GFA</span>
              <span className="font-semibold text-[#051C2C] tabular-nums">
                {projectSetup.grossArea.toLocaleString()} sq ft
              </span>
            </div>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[11px] text-[#888888]">Estimate</span>
              <span className="font-serif font-bold text-[#051C2C] tabular-nums">
                {formatCurrency(totalEstimateCost, parameters.currencySymbol)}
              </span>
            </div>
          </div>

          {/* Primary Save / Export to Excel Hook (triggers Layer 2 Modal) */}
          <button
            id="topbar-btn-save-excel"
            onClick={onOpenExcelExport}
            className="btn btn-primary text-xs whitespace-nowrap shrink-0"
            title="Save or export your estimate to Microsoft Excel (.xlsx)"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Save / Export to Excel (.xlsx)</span>
            <span className="sm:hidden">Save Excel</span>
          </button>

          {/* Quick Tab Shortcut to Chart Visualizer */}
          {activeTab !== '07_Visualizer' ? (
            <button
              id="topbar-btn-chart-studio"
              onClick={() => onSelectTab('07_Visualizer')}
              className="hidden sm:inline-flex btn btn-secondary text-xs whitespace-nowrap shrink-0"
              title="Open Dynamic Real-Time Chart Studio"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Charts</span>
            </button>
          ) : (
            <button
              id="topbar-btn-dashboard"
              onClick={() => onSelectTab('06_Dashboard')}
              className="hidden sm:inline-flex btn btn-secondary text-xs whitespace-nowrap shrink-0"
              title="Back to Executive Dashboard"
            >
              <span>Dashboard</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

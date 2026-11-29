import React from 'react';
import { ArrowRight, BookOpen, Download, Shield } from 'lucide-react';
import { buildGumroadUrl, GITHUB_REPO_URL } from '../utils/links';

export const FooterNotice: React.FC = () => {
  return (
    <footer
      id="app-privacy-footer"
      className="w-full mt-12 border-t border-[#E2E2E2] bg-white"
    >
      {/* Layer 4: Footer Conversion & Trust Block */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-8 border-b border-slate-200/80">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2
              className="font-serif font-bold text-xl sm:text-2xl text-[#051C2C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Ready to Run Real Numbers on Your Next Build or Remodel?
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              No $500/month SaaS bloat. Download once, paste your measurements, and reuse forever.
              Requires desktop Microsoft Excel (365 or 2021+).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <a
              id="cta-footer-download-free"
              href={buildGumroadUrl('demo_footer_cta')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#051C2C] hover:bg-[#1E3A5F] transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Free Core Excel ($0)</span>
            </a>

            <a
              id="cta-footer-see-pro"
              href={buildGumroadUrl('demo_footer_pro')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-[#1E3A5F] bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-colors whitespace-nowrap"
            >
              <span>See Pro Contractor Features</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <a
            id="cta-footer-github-docs"
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#1E3A5F] hover:text-[#2251FF] underline underline-offset-4 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Read Full Formula Logic &amp; Documentation on GitHub</span>
          </a>

          <span className="text-[11px] text-slate-500">
            Select &ldquo;Pro Contractor Edition&rdquo; on Gumroad for Client Quote PDF, Change
            Orders &amp; Draw Schedule.
          </span>
        </div>
      </div>

      {/* Quiet Privacy & Brand Attribution Row */}
      <div
        className="w-full py-3 px-4 sm:px-6 md:px-8 text-[11px]"
        style={{
          backgroundColor: 'var(--bg)',
          color: 'var(--grey)',
        }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#888888] shrink-0" />
            <span>
              Privacy Notice: All calculations and edits stay locally in your browser via
              localStorage. No project data is sent to any server.
            </span>
          </div>

          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-semibold text-slate-600">Theseus Workshop</span>
            <span aria-hidden="true">·</span>
            <span>Residential Construction Cost Calculator &amp; BOQ Estimator</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

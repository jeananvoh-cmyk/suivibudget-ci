import React from 'react';

type Scope = 'MINISTERE' | 'INSTITUTION' | 'COMMUNE' | 'CONSEIL_REGIONAL';

const SCOPE_INFO: Record<Scope, { total: number; documented: number; label: string }> = {
  MINISTERE: { total: 35, documented: 35, label: 'portefeuilles ministériels référencés dans la LFI 2026' },
  INSTITUTION: { total: 14, documented: 13, label: 'institutions avec budget voté (Loi de finances 2026)' },
  COMMUNE: { total: 201, documented: 30, label: 'communes avec budget municipal annoncé en ligne' },
  CONSEIL_REGIONAL: { total: 31, documented: 16, label: 'régions avec budget régional annoncé en ligne' },
};

export const BudgetDataDownloads: React.FC<{ scope: Scope }> = ({ scope }) => {
  const info = SCOPE_INFO[scope];
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:px-5 sm:py-3.5" aria-label="Télécharger les données budgétaires 2026">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs sm:text-sm text-slate-800 font-semibold">
            <strong className="font-black text-slate-900">{info.documented} / {info.total}</strong> {info.label}
            {(scope === 'COMMUNE' || scope === 'CONSEIL_REGIONAL') && (
              <span className="font-normal text-slate-600">
                {' '}· {scope === 'COMMUNE' ? '192 / 201 communes' : '31 / 31 régions'} avec dotation de l’État (Loi de finances 2026)
              </span>
            )}
          </p>
          <details className="text-[11px] text-slate-500">
            <summary className="cursor-pointer font-semibold text-slate-600 hover:text-brand-blue">
              Note sur les sources et les calculs
            </summary>
            <p className="mt-1 leading-relaxed text-slate-600">
              Les budgets votés dans la Loi de finances et les budgets propres des communes sont présentés séparément. Les chiffres issus de la presse sont signalés en attendant les documents officiels, et un montant absent n’est jamais remplacé par zéro. Pour certains portefeuilles, le rapprochement entre la section de la LFI et le ministère actuel reste à confirmer après le remaniement de janvier 2026.
            </p>
          </details>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/data/budgets-entites-2026.csv" download="budgets-entites-2026.csv"
            className="inline-flex items-center rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-700">
            Télécharger les données (CSV)
          </a>
          {scope === 'MINISTERE' && (
            <a href="/data/programmes-ministeriels-2026.csv" download="programmes-ministeriels-2026.csv"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100">
              Programmes ministériels (CSV)
            </a>
          )}
        </div>
      </div>
    </aside>
  );
};

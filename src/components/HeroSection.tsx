import React from 'react';
import { dataStore } from '../services/dataStore';
import { formatCompactFCFA } from '../utils/formatters';
import { LFI_2026_OFFICIAL_MACRO } from '../utils/publicIndicators';
import { Search, Camera, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory?: string;
  setSelectedCategory?: (cat: string) => void;
  onExploreClick: () => void;
  onSelectCommune?: (commune: string) => void;
  onOpenSendProof?: () => void;
  onNavigateTab?: (tab: 'institutions' | 'projects' | 'observatory') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  setSearchQuery,
  onExploreClick,
  onOpenSendProof,
  onNavigateTab,
}) => {
  const indicators = dataStore.getPublicIndicators();
  const { investments } = indicators;
  const hasCompleteState2026Amounts = investments.statePhysical2026Count > 0 && investments.unknownAmountState2026ProjectsCount === 0;
  const hasCompleteLocalCsv2026Amounts = investments.localCsvPhysical2026Count > 0 && investments.unknownAmountLocalCsv2026ProjectsCount === 0;
  const hasCompleteBouake2026Amounts = investments.localPortalBouakePhysical2026Count > 0 && investments.unknownAmountLocalPortalBouake2026ProjectsCount === 0;
  const hasCompletePre2026Amounts = investments.unknownAmountPre2026ProjectsCount === 0;

  return (
    <div className="bg-white border-b border-slate-200/80 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Institutional Eyebrow Tag */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold tracking-wide mb-6 border border-slate-200 shadow-2xs">
          <span>Budgets publics & projets en Côte d’Ivoire</span>
        </div>

        {/* Big Heading (Fluid & impactful continuation) */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight font-sans leading-[1.12] max-w-5xl mx-auto">
          Rendre chaque Franc public <span className="text-brand-blue">visible & utile</span> à chaque citoyen
        </h1>

        {/* Editorial Summary — niveau 1 : comprendre en moins de 10 secondes */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
          Suivez <strong className="text-slate-900">{investments.physicalAllCount.toLocaleString('fr-FR')} projets et opérations recensés</strong> (écoles, centres de santé, eau potable, routes…).
        </p>

        {/* Chiffres clés — niveau 2 */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 min-w-0">
            <p className="text-lg sm:text-xl font-black text-slate-900 break-words">
              {hasCompleteState2026Amounts ? formatCompactFCFA(investments.statePhysical2026AmountFcfa) : 'Non consolidé'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-snug">
              {investments.statePhysical2026Count.toLocaleString('fr-FR')} opérations de l’État recensées en 2026
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 min-w-0">
            <p className="text-lg sm:text-xl font-black text-slate-900 break-words">
              {hasCompleteLocalCsv2026Amounts ? formatCompactFCFA(investments.localCsvPhysical2026AmountFcfa) : 'Non consolidé'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-snug">
              {investments.localCsvPhysical2026Count.toLocaleString('fr-FR')} opérations recensées en 2026 pour les communes et régions
            </p>
          </div>
        </div>

        {/* Note courte — niveau 1 + détail dépliable niveau 3 */}
        <div className="mt-3 text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
          <p>
            Montants issus de la Loi de finances 2026 ({LFI_2026_OFFICIAL_MACRO.investmentsMilliardsLabel} d’investissements votés par l’État). Les opérations sont recensées à partir des catalogues budgétaires ; leur classement par secteur est indicatif et ne certifie pas leur réalisation sur le terrain.
          </p>
          {(investments.localPortalBouakePhysical2026Count > 0 || investments.multiYearPre2026Count > 0 || investments.unknownAmount2026ProjectsCount > 0) && (
            <details className="mt-1.5 inline-block text-xs text-slate-500">
              <summary className="cursor-pointer font-semibold text-slate-600 hover:text-brand-blue">
                Voir le détail du périmètre
              </summary>
              <p className="mt-1.5 text-left rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                Classement indicatif par secteur à partir des documents budgétaires ; le rattachement de chaque opération reste à vérifier sur la pièce source.
                {(investments.localPortalBouakePhysical2026Count > 0 || investments.multiYearPre2026Count > 0) && (
                  <>
                    {' '}Hors ces deux montants :
                    {investments.localPortalBouakePhysical2026Count > 0 && ` ${investments.localPortalBouakePhysical2026Count} projets municipaux de Bouaké (${hasCompleteBouake2026Amounts ? formatCompactFCFA(investments.localPortalBouakePhysical2026AmountFcfa) : 'montant non consolidé'})`}
                    {investments.localPortalBouakePhysical2026Count > 0 && investments.multiYearPre2026Count > 0 && ' et'}
                    {investments.multiYearPre2026Count > 0 && ` ${investments.multiYearPre2026Count} chantier pluriannuel lancé en 2021 (${hasCompletePre2026Amounts ? formatCompactFCFA(investments.multiYearPre2026AmountFcfa) : 'montant non consolidé'})`}
                    .
                  </>
                )}
                {investments.unknownAmount2026ProjectsCount > 0 && ` ${investments.unknownAmount2026ProjectsCount} projet(s) 2026 sans montant renseigné dans le catalogue.`}
                {!hasCompletePre2026Amounts && investments.multiYearPre2026Count > 0 && ` ${investments.unknownAmountPre2026ProjectsCount} projet(s) antérieur(s) sans montant renseigné dans le catalogue.`}
              </p>
            </details>
          )}
        </div>

        {/* Dual Audience Quick Action Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={onExploreClick}
            className="px-6 py-3 bg-brand-blue hover:bg-brand-blue-dark active:scale-95 text-white rounded-xl text-sm font-bold transition-all shadow-sm flex items-center gap-2"
          >
            <span>Trouver les opérations de ma commune</span>
          </button>
          
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('institutions')}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 rounded-xl text-sm font-bold transition-all border border-slate-200 flex items-center gap-2"
            >
              <span>Consulter le Budget de l'État & Ministères</span>
            </button>
          )}
        </div>

        {/* Clean Harmonized Search Bar */}
        <div className="mt-9 max-w-3xl mx-auto w-full">
          <div className="bg-slate-50 p-2 sm:p-2.5 rounded-2xl sm:rounded-full border border-slate-200 shadow-sm hover:border-slate-300 focus-within:border-brand-blue focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-blue/20 transition-all flex flex-col sm:flex-row items-center gap-2 max-w-full">
            <div className="relative w-full sm:flex-1 min-w-0 flex items-center">
              <Search className="absolute left-4.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher une commune, un ministère, un projet (ex: Bouaké, CHU, Route)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onExploreClick();
                  }
                }}
                className="w-full pl-12 pr-4 py-2.5 bg-transparent rounded-full text-slate-900 placeholder:text-slate-400 text-sm sm:text-base focus:outline-hidden font-medium"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto flex-shrink-0">
              <button
                onClick={onExploreClick}
                className="flex-1 sm:flex-none px-6 py-3 bg-brand-blue hover:bg-brand-blue-dark active:scale-95 text-white text-sm font-bold rounded-full shadow-sm transition-all flex items-center justify-center gap-2 flex-shrink-0"
              >
                <span>Explorer</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {onOpenSendProof && (
                <button
                  onClick={onOpenSendProof}
                  className="flex-1 sm:flex-none px-5 py-3 bg-white hover:bg-slate-100 active:scale-95 text-slate-700 text-sm font-bold rounded-full border border-slate-200 shadow-2xs transition-all flex items-center justify-center gap-2 flex-shrink-0"
                  title="Transmettre une photo de terrain"
                >
                  <Camera className="w-4 h-4 text-slate-600" />
                  <span className="hidden sm:inline">Constat Photo</span>
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

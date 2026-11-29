import React, { useState } from 'react';
import { X, ArrowRightLeft, Building2, MapPin, CheckCircle, TrendingUp, DollarSign, Briefcase } from 'lucide-react';
import { Institution, BudgetProject } from '../types';
import { formatFCFA, formatAmountInWords } from '../utils/formatters';
import { resolveInstitutionBudgetPresentation } from '../utils/institutionBudgetHelper';

interface CommuneComparatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  institutions: Institution[];
  projects: BudgetProject[];
  initialCommuneA?: Institution | null;
  initialCommuneB?: Institution | null;
  onNavigateToProjects: (communeName: string) => void;
}

export const CommuneComparatorModal: React.FC<CommuneComparatorModalProps> = ({
  isOpen,
  onClose,
  institutions,
  projects,
  initialCommuneA,
  initialCommuneB,
  onNavigateToProjects,
}) => {
  const mairies = institutions
    .filter(i => i.type === 'MAIRIE')
    .sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));

  const [communeAId, setCommuneAId] = useState<string>(
    initialCommuneA?.id || mairies[0]?.id || ''
  );
  const [communeBId, setCommuneBId] = useState<string>(
    initialCommuneB?.id || mairies[1]?.id || ''
  );

  if (!isOpen) return null;

  const communeA = mairies.find(m => m.id === communeAId) || mairies[0];
  const communeB = mairies.find(m => m.id === communeBId) || mairies[1];

  const getCleanName = (name: string) => (name || '').replace(/^Mairie du\s+/i, '').replace(/^Mairie de la\s+/i, '').replace(/^Mairie des\s+/i, '').replace(/^Mairie de\s+/i, '').replace(/^Mairie d['’]\s*/i, '').trim();

  const getProjectsCount = (inst: Institution) => {
    const clean = getCleanName(inst.name).toLowerCase();
    return projects.filter(p => 
      p.commune_name.toLowerCase().includes(clean) || 
      p.region_name.toLowerCase() === inst.region.toLowerCase()
    ).length;
  };

  const projectsA = getProjectsCount(communeA);
  const projectsB = getProjectsCount(communeB);

  const presentationA = resolveInstitutionBudgetPresentation(communeA);
  const presentationB = resolveInstitutionBudgetPresentation(communeB);
  const grantA = presentationA.lfi_grant?.status === 'VERIFIED_LFI' ? presentationA.lfi_grant : null;
  const grantB = presentationB.lfi_grant?.status === 'VERIFIED_LFI' ? presentationB.lfi_grant : null;

  // Le comparateur ne traite que les crédits LFI certifiés par le référentiel central.
  // Les ventilations à plus de deux composantes ne sont pas aplaties artificiellement.
  const hasBreakdownA = Boolean(
    grantA &&
    Number.isSafeInteger(grantA.total_cp_fcfa) &&
    Number.isSafeInteger(grantA.operating_cp_fcfa) &&
    Number.isSafeInteger(grantA.investment_cp_fcfa) &&
    grantA.total_cp_fcfa! > 0 &&
    grantA.operating_cp_fcfa >= 0 &&
    grantA.investment_cp_fcfa >= 0 &&
    grantA.salaries_cp_fcfa === 0 &&
    grantA.canteens_cp_fcfa === 0 &&
    grantA.annexe4_supplement_fcfa === 0 &&
    grantA.annexe8_supplement_fcfa === 0 &&
    grantA.operating_cp_fcfa + grantA.investment_cp_fcfa === grantA.total_cp_fcfa
  );
  const hasBreakdownB = Boolean(
    grantB &&
    Number.isSafeInteger(grantB.total_cp_fcfa) &&
    Number.isSafeInteger(grantB.operating_cp_fcfa) &&
    Number.isSafeInteger(grantB.investment_cp_fcfa) &&
    grantB.total_cp_fcfa! > 0 &&
    grantB.operating_cp_fcfa >= 0 &&
    grantB.investment_cp_fcfa >= 0 &&
    grantB.salaries_cp_fcfa === 0 &&
    grantB.canteens_cp_fcfa === 0 &&
    grantB.annexe4_supplement_fcfa === 0 &&
    grantB.annexe8_supplement_fcfa === 0 &&
    grantB.operating_cp_fcfa + grantB.investment_cp_fcfa === grantB.total_cp_fcfa
  );
  const functioningPctA = hasBreakdownA ? Math.round((grantA!.operating_cp_fcfa / grantA!.total_cp_fcfa!) * 100) : 0;
  const investmentPctA = hasBreakdownA ? (100 - functioningPctA) : 0;
  const functioningPctB = hasBreakdownB ? Math.round((grantB!.operating_cp_fcfa / grantB!.total_cp_fcfa!) * 100) : 0;
  const investmentPctB = hasBreakdownB ? (100 - functioningPctB) : 0;
  const budgetDiff = grantA && grantB && grantA.total_cp_fcfa != null && grantB.total_cp_fcfa != null
    ? Math.abs(grantA.total_cp_fcfa - grantB.total_cp_fcfa)
    : null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center font-extrabold text-xl shadow-lg flex-shrink-0">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-brand-blue/20 text-brand-blue mb-1">
                Comparateur Territorial
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white">
                Comparaison de Collectivités & Mairies
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-8 bg-slate-50/50">

          {/* Selectors Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            
            {/* Commune A Select */}
            <div className="bg-white p-4 rounded-2xl border-2 border-brand-blue/30 shadow-xs space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-brand-blue">
                Collectivité 1
              </label>
              <select
                value={communeAId}
                onChange={(e) => setCommuneAId(e.target.value)}
                className="w-full font-bold text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:bg-white"
              >
                {mairies.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.region})</option>
                ))}
              </select>
            </div>

            {/* Commune B Select */}
            <div className="bg-white p-4 rounded-2xl border-2 border-brand-orange/30 shadow-xs space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-brand-orange">
                Collectivité 2
              </label>
              <select
                value={communeBId}
                onChange={(e) => setCommuneBId(e.target.value)}
                className="w-full font-bold text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:bg-white"
              >
                {mairies.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.region})</option>
                ))}
              </select>
            </div>

          </div>

          {/* Comparison Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Commune A Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Région {communeA.region}</span>
                  <h3 className="text-xl font-black text-slate-900">{communeA.name}</h3>
                  {communeA.district && <p className="text-xs text-slate-500">{communeA.district}</p>}
                </div>
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5 text-brand-blue" />
                </div>
              </div>

              {/* Budget Total */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Crédits de l'État documentés (LFI 2026)</span>
                <div className="space-y-1">
                  {grantA && grantA.total_cp_fcfa != null && Number.isFinite(grantA.total_cp_fcfa) && grantA.source.source_url && Number.isInteger(Number(grantA.source.pdf_page)) ? (
                    <>
                      <div className="text-2xl font-black text-slate-900">{formatFCFA(grantA.total_cp_fcfa)}</div>
                      <div className="text-xs font-bold text-brand-blue">({formatAmountInWords(grantA.total_cp_fcfa)})</div>
                      <a
                        className="text-xs text-brand-blue underline inline-block"
                        href={`${grantA.source.source_url}#page=${grantA.source.pdf_page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {grantA.source.document_title} — p. {grantA.source.pdf_page}
                      </a>
                    </>
                  ) : (
                    <>
                      <div className="text-sm font-semibold text-slate-600">
                        Non documenté — Aucune ligne LFI nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207). Cela ne signifie pas zéro ressource publique.
                      </div>
                      {presentationA.lfi_grant?.source?.source_url && Number.isInteger(Number(presentationA.lfi_grant.source.pdf_page)) && (
                        <a
                          className="text-xs text-brand-blue underline inline-block"
                          href={`${presentationA.lfi_grant.source.source_url}#page=${presentationA.lfi_grant.source.pdf_page}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {presentationA.lfi_grant.source.document_title} — p. {presentationA.lfi_grant.source.pdf_page}
                        </a>
                      )}
                    </>
                  )}
                </div>
                {communeA.is_tax_quota_commune && (
                  <div className="inline-flex items-center px-3 py-1.5 bg-amber-50 rounded-xl border border-amber-200 text-xs font-bold text-amber-900">
                    Autonomie fiscale (quote-part d'impôts DGI)
                  </div>
                )}
              </div>

              {/* Ratios Breakdown */}
              {hasBreakdownA ? (
                <div className="space-y-2">
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex">
                    <div className="bg-brand-blue h-full" style={{ width: `${functioningPctA}%` }}></div>
                    <div className="bg-emerald-500 h-full" style={{ width: `${investmentPctA}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-brand-blue">Fonctionnement : {functioningPctA}%</span>
                    <span className="text-emerald-700">Investissement : {investmentPctA}%</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 italic">Ventilation non disponible</div>
              )}

              {/* Opérations liées */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">{projectsA} opérations répertoriées (auto.)</span>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToProjects(getCleanName(communeA.name));
                  }}
                  className="px-3.5 py-1.5 bg-brand-blue text-white text-xs font-bold rounded-full hover:bg-brand-blue-dark transition-colors"
                >
                  Voir les projets
                </button>
              </div>

              {/* RI Contact */}
              <div className="p-3 bg-slate-900 text-white rounded-2xl text-xs space-y-1">
                <span className="text-brand-orange font-bold block text-[10px] uppercase">Responsable Information (RI) :</span>
                <div className="font-bold">{communeA.info_officer_name}</div>
                <div className="text-slate-300 text-[11px]">{communeA.info_officer_email}</div>
              </div>
            </div>

            {/* Commune B Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Région {communeB.region}</span>
                  <h3 className="text-xl font-black text-slate-900">{communeB.name}</h3>
                  {communeB.district && <p className="text-xs text-slate-500">{communeB.district}</p>}
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5 text-brand-orange" />
                </div>
              </div>

              {/* Budget Total */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Crédits de l'État documentés (LFI 2026)</span>
                <div className="space-y-1">
                  {grantB && grantB.total_cp_fcfa != null && Number.isFinite(grantB.total_cp_fcfa) && grantB.source.source_url && Number.isInteger(Number(grantB.source.pdf_page)) ? (
                    <>
                      <div className="text-2xl font-black text-slate-900">{formatFCFA(grantB.total_cp_fcfa)}</div>
                      <div className="text-xs font-bold text-brand-orange">({formatAmountInWords(grantB.total_cp_fcfa)})</div>
                      <a
                        className="text-xs text-brand-orange underline inline-block"
                        href={`${grantB.source.source_url}#page=${grantB.source.pdf_page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {grantB.source.document_title} — p. {grantB.source.pdf_page}
                      </a>
                    </>
                  ) : (
                    <>
                      <div className="text-sm font-semibold text-slate-600">
                        Non documenté — Aucune ligne LFI nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207). Cela ne signifie pas zéro ressource publique.
                      </div>
                      {presentationB.lfi_grant?.source?.source_url && Number.isInteger(Number(presentationB.lfi_grant.source.pdf_page)) && (
                        <a
                          className="text-xs text-brand-orange underline inline-block"
                          href={`${presentationB.lfi_grant.source.source_url}#page=${presentationB.lfi_grant.source.pdf_page}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {presentationB.lfi_grant.source.document_title} — p. {presentationB.lfi_grant.source.pdf_page}
                        </a>
                      )}
                    </>
                  )}
                </div>
                {communeB.is_tax_quota_commune && (
                  <div className="inline-flex items-center px-3 py-1.5 bg-amber-50 rounded-xl border border-amber-200 text-xs font-bold text-amber-900">
                    Autonomie fiscale (quote-part d'impôts DGI)
                  </div>
                )}
              </div>

              {/* Ratios Breakdown */}
              {hasBreakdownB ? (
                <div className="space-y-2">
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex">
                    <div className="bg-brand-blue h-full" style={{ width: `${functioningPctB}%` }}></div>
                    <div className="bg-emerald-500 h-full" style={{ width: `${investmentPctB}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-brand-blue">Fonctionnement : {functioningPctB}%</span>
                    <span className="text-emerald-700">Investissement : {investmentPctB}%</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 italic">Ventilation non disponible</div>
              )}

              {/* Opérations liées */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">{projectsB} opérations répertoriées (auto.)</span>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToProjects(getCleanName(communeB.name));
                  }}
                  className="px-3.5 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-full hover:bg-orange-600 transition-colors"
                >
                  Voir les projets
                </button>
              </div>

              {/* RI Contact */}
              <div className="p-3 bg-slate-900 text-white rounded-2xl text-xs space-y-1">
                <span className="text-brand-orange font-bold block text-[10px] uppercase">Responsable Information (RI) :</span>
                <div className="font-bold">{communeB.info_officer_name}</div>
                <div className="text-slate-300 text-[11px]">{communeB.info_officer_email}</div>
              </div>
            </div>

          </div>

          {/* Key Insight Difference */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs text-slate-600">
            <span className="font-semibold">Écart entre crédits LFI documentés :</span>
            {budgetDiff !== null ? (
              <strong className="text-slate-900 font-black text-sm">
                {formatFCFA(budgetDiff)} <span className="text-brand-blue text-xs font-bold">({formatAmountInWords(budgetDiff)})</span>
              </strong>
            ) : (
              <strong className="text-slate-500 font-bold text-xs">
                Écart non calculable (au moins un montant non documenté)
              </strong>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all"
          >
            Fermer le Comparateur
          </button>
        </div>

      </div>
    </div>
  );
};

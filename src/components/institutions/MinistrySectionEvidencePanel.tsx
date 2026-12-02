import React from 'react';
import sectionEvidence from '../../../docs/references/2026/ministry-reconciliation/SECTION_PROGRAM_CROSSCHECK_22_2026.json';
import actionEvidence from '../../../docs/references/2026/ministry-reconciliation/ANNEX4_ACTION_SUM_CROSSCHECK_2026.json';
import complementaryActions from '../../../docs/references/2026/ministry-reconciliation/LFI_2026_ACTION_COMPLEMENTS_4_PROGRAMMES.json';
import officialProgramNames from '../../data/ministryOfficialProgramLabels2026.json';
import lfiArticle15Programs from '../../data/ministryLfiArticle15Programs2026.json';
import { formatFCFA, formatAmountInWords } from '../../utils/formatters';

const ANNEX4_URL = 'https://www.dgbf.ci/wp-content/uploads/2025/12/Annexe-4-DPPD-PAP-2026-2028.pdf';
const LFI_URL = 'https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf';

interface Props {
  institutionId: string;
}

/**
 * Documentary section evidence only. It must never be summed into a
 * ministry's own credits or represented as execution expenditure.
 */
export const MinistrySectionEvidencePanel: React.FC<Props> = ({ institutionId }) => {
  const section = sectionEvidence.sections.find(s => s.portfolio_ids.includes(institutionId));
  const article15 = lfiArticle15Programs.records.find(s => s.portfolio_ids.includes(institutionId));
  if (!section && !article15) return null;

  // Douze sections non détaillées dans l'ancien rapprochement Annexe 4
  // disposent cependant de programmes chiffrés et nommés dans l'article 15.
  // Ils sont publiés avec leur propre périmètre légal, sans simuler de codes DGBF.
  if (!section && article15) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3"
        aria-label="Programmes officiels de la loi de finances 2026">
        <h4 className="text-sm font-black text-slate-900">
          Programmes budgétaires (section {article15.section_code} · Loi de finances 2026)
        </h4>
        <p className="text-xs text-slate-700">
          Détail des programmes qui composent le budget voté de cette section (article 15 de la Loi de finances 2026).
        </p>
        <p className="font-black text-lg text-slate-900">{formatFCFA(article15.section_cp_2026_fcfa)}</p>
        <p className="text-xs text-slate-600">{formatAmountInWords(article15.section_cp_2026_fcfa)}</p>
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
          {article15.programmes.map(programme => (
            <div key={programme.number}
              className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 p-3 text-xs">
              <div className="font-semibold text-slate-800">
                Programme {programme.number} — {programme.name}
              </div>
              <div className="sm:text-right shrink-0">
                <p className="font-black text-slate-900">{formatFCFA(programme.cp_2026_fcfa)}</p>
                <p className="text-[10px] text-slate-600">{formatAmountInWords(programme.cp_2026_fcfa)}</p>
              </div>
            </div>
          ))}
        </div>
        <a href={`${LFI_URL}#page=${article15.lfi_pdf_page}`} target="_blank" rel="noopener noreferrer"
          className="text-xs underline text-brand-blue">
          Consulter les {article15.programmes.length} programmes dans la Loi de finances 2026 (p. {article15.lfi_pdf_page})
        </a>
        <p className="text-[11px] text-slate-600" role="note">
          Détail par action non publié dans ce tableau.
        </p>
      </section>
    );
  }

  if (!section) return null;

  const sectionShared = section.portfolio_ids.length > 1;
  const programmeNames: Record<string, string> = officialProgramNames.names;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3" aria-label="Preuves budgétaires officielles de section">
      <div className="space-y-1">
        <h4 className="text-sm font-black text-slate-900">Détail de la section {section.section_code} (Loi de finances 2026)</h4>
        <p className="text-xs text-slate-600">
          Crédits votés pour cette section budgétaire.
          {sectionShared ? ' Cette section est partagée entre deux ministères et n’est comptée qu’une seule fois.' : ''}
        </p>
        <p className="font-bold text-lg text-slate-900">{formatFCFA(section.section_cp_2026_fcfa)}</p>
        <p className="text-xs text-slate-600">{formatAmountInWords(section.section_cp_2026_fcfa)}</p>
        <a href={`${LFI_URL}#page=${section.lfi_2026_pdf_page}`} target="_blank" rel="noopener noreferrer"
          className="text-xs underline text-brand-blue">
          Source : Loi de finances 2026 (p. {section.lfi_2026_pdf_page})
        </a>
      </div>
      <div className="space-y-2 border-t border-slate-200 pt-3">
        <h5 className="text-xs font-black uppercase text-slate-700">Programmes de la section ({section.programs.length})</h5>
        {section.programs.map(program => {
          const actions = actionEvidence.programs.find(a =>
            a.section_code === section.section_code && a.program_code === program.official_code,
          );
          const supplement = complementaryActions.records.find(r =>
            r.section_code === section.section_code && r.program_code === program.official_code,
          );
          return (
            <div key={program.official_code} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <span className="text-xs font-bold text-slate-800">{programmeNames[program.official_code]} (DGBF {program.official_code})</span>
                <span className="text-xs font-bold text-slate-900">{formatFCFA(program.cp_2026_fcfa)}</span>
              </div>
              <p className="text-[11px] text-slate-600">{formatAmountInWords(program.cp_2026_fcfa)}</p>
              <div className="flex flex-wrap justify-between gap-2 text-[11px]">
                <span className="text-slate-600">
                  {actions?.actions_count
                    ? `${actions.actions_count} action(s) détaillée(s)`
                    : supplement
                      ? `${supplement.actions.length} action(s) détaillée(s)`
                      : 'Détail des actions non publié'}
                </span>
                <a href={`${ANNEX4_URL}#page=${program.annex4_pdf_page}`} target="_blank"
                  rel="noopener noreferrer" className="underline text-brand-blue">
                  Annexe 4 (p. {program.annex4_pdf_page})
                </a>
              </div>
              {supplement && (
                <div className="text-[11px] border-t border-slate-200 pt-2 space-y-1">
                  {supplement.actions.map(action => (
                    <div key={action.code} className="flex flex-wrap justify-between gap-2">
                      <span>{action.code} — {action.name}</span>
                      <span className="font-semibold">{formatFCFA(action.cp_fcfa)},{' '}
                        <a href={`${LFI_URL}#page=${action.lfi_pdf_page}`} className="underline text-brand-blue"
                          target="_blank" rel="noopener noreferrer">LFI p. {action.lfi_pdf_page}</a>
                      </span>
                    </div>
                  ))}
                  <p className="text-slate-600">L’Annexe 4 ne donne pas le détail de ces actions sous ce code ;
                    la Loi de finances fournit une ventilation financière directement vérifiable.</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-[11px] text-slate-600" role="note">
        Ces programmes détaillent le budget voté ci-dessus (ils ne s’y ajoutent pas).
      </p>
    </section>
  );
};

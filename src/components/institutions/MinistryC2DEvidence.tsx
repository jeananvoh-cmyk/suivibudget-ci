import React from 'react';
import c2d from '../../../docs/references/2026/ministry-reconciliation/PR31_C2D_2026_DISCREPANCY_PROVENANCE.json';
import registry from '../../../docs/references/2026/MINISTRY_DOCUMENTATION_REGISTRY_2026.json';
import { formatAmountInWords, formatFCFA } from '../../utils/formatters';

const LFI = 'https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf';

type Props = { institutionId: string };

/** An official C2D financing category, not additional credits to add to a published total. */
export const MinistryC2DEvidence: React.FC<Props> = ({ institutionId }) => {
  const portfolio = registry.institutions.find(i => i.institution_id === institutionId);
  const section = c2d.sections.find(i => i.section_code === portfolio?.dgbf_code);
  if (!section) return null;

  const shared = institutionId === 'gov-035';

  return (
    <section aria-label="Financements C2D officiels 2026" className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
      <h4 className="font-black text-sm text-slate-900">Projets financés sur C2D (section {section.section_code})</h4>
      {shared ? (
        <p className="text-xs text-amber-800">La section 229 est partagée avec le ministère de l’Agriculture : les financements C2D correspondants sont déjà affichés sur sa fiche.</p>
      ) : (
        <>
          <div className="font-black text-lg text-slate-900">{formatFCFA(section.c2d_cp_2026_fcfa)}</div>
          <p className="text-xs text-slate-600">{formatAmountInWords(section.c2d_cp_2026_fcfa)}</p>
          <p className="text-xs text-slate-600">
            Crédits C2D inscrits dans un tableau distinct de la Loi de finances 2026 (budget prévisionnel, distinct des dépenses exécutées).
          </p>
        </>
      )}
      <a className="text-xs underline text-brand-blue" href={`${LFI}#page=${section.lfi_pdf_page}`}
        target="_blank" rel="noopener noreferrer">Loi de finances 2026 · tableau C2D (p. {section.lfi_pdf_page})</a>
      <p className="text-xs text-slate-500">Le total national C2D prévu en 2026 est de 74,4 milliards FCFA, répartis sur 14 sections.</p>
    </section>
  );
};

import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { CommuneComparatorModal } from '../CommuneComparatorModal';
import { ALL_COMMUNES_DATA } from '../../data/officialDataFromCsv';
import type { Institution } from '../../types';

function decodeHtml(html: string): string {
  return html
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');
}

function getCommune(id: string): Institution {
  const inst = ALL_COMMUNES_DATA.find(c => c.id === id);
  if (!inst) {
    throw new Error(`Commune introuvable dans ALL_COMMUNES_DATA: ${id}`);
  }
  return inst;
}

describe('CommuneComparatorModal — Fiabilité LFI 2026 et communes sans ligne nominative', () => {
  const bingerville = getCommune('inst-com-bingerville');
  const cocody = getCommune('inst-com-cocody');
  const abobo = getCommune('inst-com-abobo');
  const yopougon = getCommune('inst-com-yopougon');
  const agboville = getCommune('inst-com-agboville');

  const renderPair = (communeA: Institution, communeB: Institution): string =>
    decodeHtml(
      renderToStaticMarkup(
        <CommuneComparatorModal
          isOpen
          onClose={() => {}}
          institutions={ALL_COMMUNES_DATA}
          projects={[]}
          initialCommuneA={communeA}
          initialCommuneB={communeB}
          onNavigateToProjects={() => {}}
        />
      )
    );

  it('Bingerville / Cocody : affiche la dotation LFI Bingerville (#page=207), Non documenté + badge complémentaire pour Cocody, et écart non calculable', () => {
    const html = renderPair(bingerville, cocody);

    // Titre LFI exact sur les deux colonnes
    expect(html.match(/Crédits de l'État documentés \(LFI 2026\)/g)).toHaveLength(2);

    // Bingerville : crédits État LFI 2026 + ancre #page=207 + ventilation certifiée
    expect(html).toContain('1 017 785 296 FCFA');
    expect(html).toContain(
      'href="https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=207"'
    );
    expect(html).toContain('Fonctionnement : 22%');
    expect(html).toContain('Investissement : 78%');
    // Aucune confusion avec les budgets primitifs communaux
    expect(html).not.toContain('4 046 222 000');
    expect(html).not.toContain('19,7 Milliards');

    // Cocody : état documentaire LFI non documenté + badge autonomie fiscale complémentaire
    expect(html).toContain(
      'Non documenté — Aucune ligne LFI nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207). Cela ne signifie pas zéro ressource publique.'
    );
    expect(html).toContain("Autonomie fiscale (quote-part d'impôts DGI)");

    // Bloc d'écart toujours présent et non calculable
    expect(html).toContain('Écart entre crédits LFI documentés :');
    expect(html).toContain('Écart non calculable (au moins un montant non documenté)');

    // Aucun faux zéro ni valeur indéfinie
    expect(html).not.toContain('0 FCFA');
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('undefined');
  });

  it('Bingerville / Abobo : affiche la dotation LFI Bingerville (#page=207), Non documenté + badge complémentaire pour Abobo, et écart non calculable', () => {
    const html = renderPair(bingerville, abobo);

    expect(html.match(/Crédits de l'État documentés \(LFI 2026\)/g)).toHaveLength(2);
    expect(html).toContain('1 017 785 296 FCFA');
    expect(html).toContain(
      'href="https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=207"'
    );
    expect(html).toContain(
      'Non documenté — Aucune ligne LFI nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207). Cela ne signifie pas zéro ressource publique.'
    );
    expect(html).toContain("Autonomie fiscale (quote-part d'impôts DGI)");
    expect(html).toContain('Écart entre crédits LFI documentés :');
    expect(html).toContain('Écart non calculable (au moins un montant non documenté)');
    expect(html).not.toContain('0 FCFA');
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('undefined');
  });

  it('Cocody / Yopougon : affiche Non documenté et le badge d’autonomie fiscale pour les deux communes ainsi que l’écart non calculable', () => {
    const html = renderPair(cocody, yopougon);

    expect(html.match(/Crédits de l'État documentés \(LFI 2026\)/g)).toHaveLength(2);
    expect(
      html.match(
        /Non documenté — Aucune ligne LFI nominative identifiée dans le bloc des concours aux collectivités \(pp\. 200–207\)\. Cela ne signifie pas zéro ressource publique\./g
      )
    ).toHaveLength(2);
    expect(html.match(/Autonomie fiscale \(quote-part d'impôts DGI\)/g)).toHaveLength(2);
    expect(html).toContain('Écart entre crédits LFI documentés :');
    expect(html).toContain('Écart non calculable (au moins un montant non documenté)');

    // Aucune confusion avec le BP de Yopougon ni faux zéro / NaN / undefined
    expect(html).not.toContain('17 000 000 000');
    expect(html).not.toContain('0 FCFA');
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('undefined');
  });

  it('calcule correctement l’écart lorsque les deux communes disposent de crédits LFI 2026 certifiés', () => {
    const html = renderPair(bingerville, agboville);

    expect(html).toContain('Écart entre crédits LFI documentés :');
    expect(html).not.toContain('Écart non calculable');
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('undefined');
  });
});

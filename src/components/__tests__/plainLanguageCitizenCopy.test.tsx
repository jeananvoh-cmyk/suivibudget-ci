import React from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HeroSection } from '../HeroSection';
import { StatImpactBanner } from '../StatImpactBanner';
import { ProjectCard } from '../ProjectCard';
import { Footer } from '../Footer';
import { SpotlightSearchModal } from '../SpotlightSearchModal';
import { CommuneComparatorModal } from '../CommuneComparatorModal';
import { BudgetDataDownloads } from '../institutions/BudgetDataDownloads';
import { BudgetReferenceHeader } from '../institutions/MinistryBudgetHeader';
import { ObservatoryPage } from '../../pages/ObservatoryPage';
import { DocumentsPage } from '../../pages/DocumentsPage';
import { AnnuaireIndexPage } from '../../pages/institutions/AnnuaireIndexPage';
import { HomePage } from '../../pages/HomePage';
import { formatCategoryLabel } from '../../data/categories';
import { ALL_COMMUNES_DATA } from '../../data/institutionsData';
import { REGULATORY_AUTHORITIES_DATA } from '../../data/regulatoryAuthoritiesData';
import { dataStore } from '../../services/dataStore';
import type { BudgetProject } from '../../types';

const FORBIDDEN_INTERNAL_OR_AI_STRINGS = [
  '(P7)',
  'P7:',
  '(Principe 9)',
  '(Principe 2)',
  '(APPROVED)',
  '(STATUT APPROVED)',
  'modération staff',
  'modération STAFF',
  'sans élargir le produit',
  '(Auto. CSV)',
  '(auto.)',
  'Moteur Unifié',
  'Gamification Collective',
  'classification automatisée',
  'officialNationalProjects2026.json',
  'officialProjectsFromCsv.json',
  'docs/audits/',
  'modèles démonstratifs',
  'sentinelles citoyennes',
  'Document généré automatiquement',
  'table citizen_proofs',
];

function expectNoInternalJargon(html: string, label: string) {
  for (const forbidden of FORBIDDEN_INTERNAL_OR_AI_STRINGS) {
    expect(html, `${label} ne doit pas contenir "${forbidden}"`).not.toContain(forbidden);
  }
}

describe('Plain-language citizen copy & anti-jargon regression gate', () => {
  it('formate les codes internes de catégorie en libellés français lisibles', () => {
    expect(formatCategoryLabel('EAU_POTABLE')).toBe('Eau potable');
    expect(formatCategoryLabel('INFRASTRUCTURE')).toBe('Infrastructures');
    expect(formatCategoryLabel('EDUCATION')).toBe('Éducation');
    expect(formatCategoryLabel('SANTE')).toBe('Santé');
    expect(formatCategoryLabel('AUTRE')).toBe('Autres projets');
  });

  it('n’affiche aucun code interne, note d’audit ou jargon IA dans les composants vitrines et pages clés', () => {
    const stats = dataStore.getImpactStats();
    const institutions = dataStore.getInstitutions();
    const projects = dataStore.getProjects();

    const sampleProject: BudgetProject = {
      id: 'sample-water-project',
      title: 'Construction d’un château d’eau à Abengourou',
      commune_name: 'Abengourou',
      region_name: 'Indénié-Djuablin',
      category: 'EAU_POTABLE',
      nature_expense: 'Investissements',
      budget_amount_fcfa: 450_000_000,
      fiscal_year: 2026,
      current_status: 'NOT_STARTED',
      progress_percentage: 0,
      created_at: '2026-01-01',
      scope_level: 'LOCAL',
    };

    const homeHtml = renderToStaticMarkup(
      <HomePage
        searchQuery=""
        setSearchQuery={() => {}}
        onSelectProject={() => {}}
        onOpenSendProof={() => {}}
        onOpenShare={() => {}}
        onNavigateTab={() => {}}
      />
    );
    const heroHtml = renderToStaticMarkup(
      <HeroSection searchQuery="" setSearchQuery={() => {}} onExploreClick={() => {}} onNavigateTab={() => {}} />
    );
    const bannerHtml = renderToStaticMarkup(<StatImpactBanner stats={stats} />);
    const cardHtml = renderToStaticMarkup(
      <ProjectCard project={sampleProject} onSelect={() => {}} onSendProof={() => {}} onShare={() => {}} />
    );
    const footerHtml = renderToStaticMarkup(<Footer activeTab="home" onNavigateTab={() => {}} />);
    const downloadsHtml = renderToStaticMarkup(<BudgetDataDownloads scope="COMMUNE" />);
    const ministryDownloadsHtml = renderToStaticMarkup(<BudgetDataDownloads scope="MINISTERE" />);
    const observatoryHtml = renderToStaticMarkup(
      <ObservatoryPage onOpenSendProof={() => {}} onSelectProjectById={() => {}} />
    );
    const documentsHtml = renderToStaticMarkup(<DocumentsPage onNavigateToCaidp={() => {}} />);
    const annuaireHtml = renderToStaticMarkup(
      <AnnuaireIndexPage
        onNavigateToSection={() => {}}
        mairiesCount={201}
        regionsCount={31}
        ministersCount={35}
        institutionsCount={14}
        regulatorsCount={7}
      />
    );
    const spotlightHtml = renderToStaticMarkup(
      <SpotlightSearchModal
        isOpen={true}
        onClose={() => {}}
        institutions={institutions.slice(0, 20)}
        projects={projects.slice(0, 20)}
        onSelectInstitution={() => {}}
        onSelectProject={() => {}}
        onSelectOfficial={() => {}}
      />
    );

    const cocody = ALL_COMMUNES_DATA.find((c) => c.id === 'inst-com-cocody')!;
    const bingerville = ALL_COMMUNES_DATA.find((c) => c.id === 'inst-com-bingerville')!;
    const comparatorHtml = renderToStaticMarkup(
      <CommuneComparatorModal
        isOpen={true}
        onClose={() => {}}
        institutions={[cocody, bingerville]}
        projects={[]}
        initialCommuneA={cocody}
        initialCommuneB={bingerville}
        onNavigateToProjects={() => {}}
      />
    );

    const indexHtml = readFileSync(join(process.cwd(), 'index.html'), 'utf8');

    const renderedTargets: Array<[string, string]> = [
      ['HomePage', homeHtml],
      ['HeroSection', heroHtml],
      ['StatImpactBanner', bannerHtml],
      ['ProjectCard', cardHtml],
      ['Footer', footerHtml],
      ['BudgetDataDownloads', downloadsHtml],
      ['BudgetDataDownloadsMinistry', ministryDownloadsHtml],
      ['ObservatoryPage', observatoryHtml],
      ['DocumentsPage', documentsHtml],
      ['AnnuaireIndexPage', annuaireHtml],
      ['SpotlightSearchModal', spotlightHtml],
      ['CommuneComparatorModal', comparatorHtml],
      ['index.html', indexHtml],
    ];

    for (const [label, html] of renderedTargets) {
      expectNoInternalJargon(html, label);
    }

    expect(ministryDownloadsHtml).toContain('35 / 35');
    expect(ministryDownloadsHtml).toContain('portefeuilles ministériels référencés dans la LFI 2026');
    expect(ministryDownloadsHtml).toContain('reste à confirmer après le remaniement de janvier 2026');
    expect(ministryDownloadsHtml).not.toContain('ministères avec budget voté');
    expect(homeHtml).toContain('Répartition indicative par secteur');
    expect(observatoryHtml).toContain('Le recensement ne signifie pas');
    expect(bannerHtml).toContain('classement indicatif');

    // ProjectCard et HomePage doivent afficher le libellé français lisible et jamais le code brut EAU_POTABLE
    expect(cardHtml).toContain('Eau potable');
    expect(cardHtml).not.toContain('EAU_POTABLE');
    expect(homeHtml).not.toContain('EAU_POTABLE');
    expect(cardHtml).toContain('Prévision budgétaire');
  }, 30000);

  it('préserve les garde-fous financiers critiques (Cocody, Bingerville, régulateurs, comparateur LFI)', () => {
    const cocody = ALL_COMMUNES_DATA.find((c) => c.id === 'inst-com-cocody')!;
    const bingerville = ALL_COMMUNES_DATA.find((c) => c.id === 'inst-com-bingerville')!;
    const arcop = REGULATORY_AUTHORITIES_DATA.find((r) => r.id === 'aai-arcop')!;
    const artci = REGULATORY_AUTHORITIES_DATA.find((r) => r.id === 'aai-artci')!;
    const anare = REGULATORY_AUTHORITIES_DATA.find((r) => r.id === 'aai-anare')!;

    const cocodyHtml = renderToStaticMarkup(<BudgetReferenceHeader institution={cocody} />);
    expectNoInternalJargon(cocodyHtml, 'BudgetReferenceHeader(Cocody)');
    expect(cocodyHtml).toContain('Environ 19,7 Milliards FCFA');
    expect(cocodyHtml).toContain('Chiffre presse (budget officiel attendu)');
    expect(cocodyHtml).toContain('#page=207');
    expect(cocodyHtml).toContain('Non documenté');

    const bingervilleHtml = renderToStaticMarkup(<BudgetReferenceHeader institution={bingerville} />);
    expectNoInternalJargon(bingervilleHtml, 'BudgetReferenceHeader(Bingerville)');
    expect(bingervilleHtml).toContain('#page=207');

    const arcopHtml = renderToStaticMarkup(<BudgetReferenceHeader institution={arcop} />);
    expectNoInternalJargon(arcopHtml, 'BudgetReferenceHeader(ARCOP)');
    expect(arcopHtml).toContain('Budget global de l’autorité');
    expect(arcopHtml).toContain('Non documenté');
    expect(arcopHtml).toContain('Subvention de l’État');

    const artciHtml = renderToStaticMarkup(<BudgetReferenceHeader institution={artci} compact />);
    expectNoInternalJargon(artciHtml, 'BudgetReferenceHeader(ARTCI)');
    expect(artciHtml).toContain('Non documenté');
    expect(artciHtml).toContain('Budget global non documenté');

    const anareHtml = renderToStaticMarkup(<BudgetReferenceHeader institution={anare} compact />);
    expectNoInternalJargon(anareHtml, 'BudgetReferenceHeader(ANARE-CI)');
    expect(anareHtml).toContain('Non documenté');
    expect(anareHtml).toContain('Budget global non documenté');

    const comparatorHtml = renderToStaticMarkup(
      <CommuneComparatorModal
        isOpen={true}
        onClose={() => {}}
        institutions={[cocody, bingerville]}
        projects={[]}
        initialCommuneA={cocody}
        initialCommuneB={bingerville}
        onNavigateToProjects={() => {}}
      />
    );
    expect(comparatorHtml).toContain('Non documenté');
    expect(comparatorHtml).toContain('Écart non calculable');
  });
});

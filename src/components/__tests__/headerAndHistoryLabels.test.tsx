import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Header } from '../Header';
import { LocalBudgetHistoryView, getEntityScopeLabel } from '../LocalBudgetHistoryView';
import { NATIONAL_INSTITUTIONS_DATA } from '../../data/nationalBudgetData';
import { REGULATORY_AUTHORITIES_DATA } from '../../data/regulatoryAuthoritiesData';
import { Institution } from '../../types';

describe('Header & LocalBudgetHistoryView — Compteur 14 et libellés selon le type d’entité (A4, A5)', () => {
  it('affiche le compteur réel NATIONAL_INSTITUTIONS_DATA.length (14) pour Institutions de la République dans Header (A4)', () => {
    expect(NATIONAL_INSTITUTIONS_DATA.length).toBe(14);

    const html = renderToStaticMarkup(
      <Header
        activeTab="home"
        setActiveTab={vi.fn()}
        searchQuery=""
        setSearchQuery={vi.fn()}
      />
    );

    expect(html).toContain('Institutions de la République');
    expect(html).toMatch(/Institutions de la République<\/span><span[^>]*>14<\/span>/);
  });

  it('retourne le pronom/groupe nominal exact selon Institution.type via getEntityScopeLabel (A5)', () => {
    expect(getEntityScopeLabel('INSTITUTION')).toBe('pour cette institution');
    expect(getEntityScopeLabel('AUTORITE_REGULATION')).toBe('pour cette autorité de régulation');
    expect(getEntityScopeLabel('MINISTERE')).toBe('pour ce ministère');
    expect(getEntityScopeLabel('MAIRIE')).toBe('pour cette collectivité');
    expect(getEntityScopeLabel('REGION')).toBe('pour cette collectivité');
    expect(getEntityScopeLabel('DISTRICT')).toBe('pour cette collectivité');
  });

  it('affiche les libellés contextualisés dans les états vides de LocalBudgetHistoryView (A5)', () => {
    const assnat = NATIONAL_INSTITUTIONS_DATA.find(i => i.id === 'inst-assnat')!;
    const assnatHtml = renderToStaticMarkup(
      <LocalBudgetHistoryView institution={assnat} onOpenDocRequest={vi.fn()} />
    );
    expect(assnatHtml).toContain('Aucun compte administratif n’est référencé dans SuiviBudget pour le moment pour cette institution.');
    expect(assnatHtml).toContain('Aucune version antérieure de budget primitif enregistrée pour cette institution.');
    expect(assnatHtml).not.toContain('pour cette collectivité');

    const artci = REGULATORY_AUTHORITIES_DATA.find(i => i.id === 'aai-artci')!;
    const artciHtml = renderToStaticMarkup(
      <LocalBudgetHistoryView institution={artci} onOpenDocRequest={vi.fn()} />
    );
    expect(artciHtml).toContain('Aucun compte administratif n’est référencé dans SuiviBudget pour le moment pour cette autorité de régulation.');
    expect(artciHtml).toContain('Aucune version antérieure de budget primitif enregistrée pour cette autorité de régulation.');
    expect(artciHtml).not.toContain('pour cette collectivité');

    const communeWithoutHistory: Institution = {
      id: 'commune-sans-historique-test',
      name: 'Mairie Test Sans Historique',
      type: 'MAIRIE',
      region: 'Bélier',
      district: 'Lacs',
      budget_functioning_fcfa: null,
      budget_investment_fcfa: null,
      total_budget_fcfa: null,
    };
    const communeHtml = renderToStaticMarkup(
      <LocalBudgetHistoryView institution={communeWithoutHistory} onOpenDocRequest={vi.fn()} />
    );
    expect(communeHtml).toContain('Aucun compte administratif n’est référencé dans SuiviBudget pour le moment pour cette collectivité.');
    expect(communeHtml).toContain('Aucune version antérieure de budget primitif enregistrée pour cette collectivité.');
  });
});

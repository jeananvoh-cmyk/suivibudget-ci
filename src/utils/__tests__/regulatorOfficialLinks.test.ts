import { describe, expect, it } from 'vitest';
import { REGULATORY_AUTHORITIES_DATA } from '../../data/regulatoryAuthoritiesData';
import { ALL_LEGAL_DOCUMENTS } from '../../data/caidpDocumentsCatalog';

describe('Liens institutionnels vérifiés — ARTCI et ANARE-CI', () => {
  it('utilise l’URL canonique officielle https://artci.ci et la page Facebook officielle vérifiée sur artci.ci', () => {
    const artci = REGULATORY_AUTHORITIES_DATA.find((item) => item.id === 'aai-artci');
    expect(artci).toBeDefined();
    expect(artci?.website).toBe('https://artci.ci');
    expect(artci?.facebook_url).toBe('https://www.facebook.com/artcipageofficielle');
    expect(artci?.facebook_url).not.toContain('ARTCIOfficiel');
    // Garde-fou financier : aucune donnée budgétaire inventée
    expect(artci?.total_budget_fcfa).toBeNull();
    expect(artci?.budget_functioning_fcfa).toBeNull();
    expect(artci?.budget_investment_fcfa).toBeNull();
  });

  it('aligne les portails CAIDP ARTCI sur l’URL canonique https://artci.ci', () => {
    const artciDocs = ALL_LEGAL_DOCUMENTS.filter((doc) => doc.specificEntityKey === 'ARTCI');
    expect(artciDocs.length).toBeGreaterThanOrEqual(2);
    for (const doc of artciDocs) {
      expect(doc.officialPortalUrl).toBe('https://artci.ci');
    }
  });

  it('conserve le domaine officiel ANARE-CI sans inventer de budget ni d’URL alternative non vérifiée', () => {
    const anare = REGULATORY_AUTHORITIES_DATA.find((item) => item.id === 'aai-anare');
    expect(anare).toBeDefined();
    expect(anare?.website).toMatch(/^https:\/\/(www\.)?anare\.ci\/?$/);
    expect(anare?.total_budget_fcfa).toBeNull();
    expect(anare?.budget_functioning_fcfa).toBeNull();
    expect(anare?.budget_investment_fcfa).toBeNull();
  });
});

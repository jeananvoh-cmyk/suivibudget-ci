import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

type HookState = {
  slots: any[];
  index: number;
};

const hookState: HookState = {
  slots: [],
  index: 0,
};

function resetHooks() {
  hookState.slots = [];
  hookState.index = 0;
}

function depsChanged(prevDeps: unknown[] | undefined, nextDeps: unknown[] | undefined): boolean {
  if (!prevDeps || !nextDeps) return true;
  if (prevDeps.length !== nextDeps.length) return true;
  return prevDeps.some((dep, idx) => !Object.is(dep, nextDeps[idx]));
}

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>();
  return {
    ...actual,
    default: {
      ...actual,
      useState: (initial: any) => {
        const idx = hookState.index++;
        if (!(idx in hookState.slots)) {
          hookState.slots[idx] = typeof initial === 'function' ? initial() : initial;
        }
        const setState = (next: any) => {
          hookState.slots[idx] = typeof next === 'function' ? next(hookState.slots[idx]) : next;
        };
        return [hookState.slots[idx], setState];
      },
      useRef: (initial: any) => {
        const idx = hookState.index++;
        if (!(idx in hookState.slots)) {
          hookState.slots[idx] = { current: initial };
        }
        return hookState.slots[idx];
      },
      useEffect: () => {
        hookState.index++;
      },
      useMemo: (factory: () => any, deps?: unknown[]) => {
        const idx = hookState.index++;
        const prev = hookState.slots[idx];
        if (!prev || depsChanged(prev.deps, deps)) {
          hookState.slots[idx] = { value: factory(), deps };
        }
        return hookState.slots[idx].value;
      },
    },
    useState: (initial: any) => {
      const idx = hookState.index++;
      if (!(idx in hookState.slots)) {
        hookState.slots[idx] = typeof initial === 'function' ? initial() : initial;
      }
      const setState = (next: any) => {
        hookState.slots[idx] = typeof next === 'function' ? next(hookState.slots[idx]) : next;
      };
      return [hookState.slots[idx], setState];
    },
    useRef: (initial: any) => {
      const idx = hookState.index++;
      if (!(idx in hookState.slots)) {
        hookState.slots[idx] = { current: initial };
      }
      return hookState.slots[idx];
    },
    useEffect: () => {
      hookState.index++;
    },
    useMemo: (factory: () => any, deps?: unknown[]) => {
      const idx = hookState.index++;
      const prev = hookState.slots[idx];
      if (!prev || depsChanged(prev.deps, deps)) {
        hookState.slots[idx] = { value: factory(), deps };
      }
      return hookState.slots[idx].value;
    },
  };
});

import { SpotlightSearchModal } from '../SpotlightSearchModal';
import { Institution } from '../../types';

function collectText(node: any): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(collectText).join(' ');
  if (typeof node === 'object' && node.props) {
    return collectText(node.props.children);
  }
  return '';
}

function findElements(node: any, predicate: (el: any) => boolean, acc: any[] = []): any[] {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    for (const item of node) findElements(item, predicate, acc);
    return acc;
  }
  if (node.type && predicate(node)) {
    acc.push(node);
  }
  if (node.props?.children) {
    findElements(node.props.children, predicate, acc);
  }
  return acc;
}

const sampleInstitutions: Institution[] = [
  {
    id: 'mairie-cocody',
    name: 'Mairie de Cocody',
    type: 'MAIRIE',
    region: 'Abidjan',
    district: "Autonome d'Abidjan",
    departement: 'Cocody',
    leader_name: 'M. JEAN-MARC YACE',
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
  },
  {
    id: 'region-gbeke',
    name: 'Conseil Régional de Gbêkê',
    type: 'REGION',
    region: 'Gbêkê',
    district: 'Vallée du Bandama',
    departement: 'Bouaké',
    leader_name: 'M. JACQUES ASSAHORE KONAN',
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
  },
];

describe('SpotlightSearchModal — Recherche Grandes Institutions, Régulateurs & Routage (A1)', () => {
  beforeEach(() => {
    resetHooks();
  });

  function renderModal(overrides: Partial<React.ComponentProps<typeof SpotlightSearchModal>> = {}) {
    hookState.index = 0;
    return SpotlightSearchModal({
      isOpen: true,
      onClose: vi.fn(),
      institutions: sampleInstitutions,
      projects: [],
      onSelectInstitution: vi.fn(),
      onSelectProject: vi.fn(),
      onSelectOfficial: vi.fn(),
      ...overrides,
    });
  }

  function typeQuery(tree: any, value: string) {
    const inputs = findElements(tree, el => el.type === 'input');
    expect(inputs.length).toBeGreaterThan(0);
    inputs[0].props.onChange({ target: { value } });
  }

  it('trouve le CESEC via "Aka Aouélé" dans Grandes Institutions et déclenche onSelectInstitution(..., "NATIONAL")', () => {
    const onSelectInstitution = vi.fn();
    const onClose = vi.fn();
    let tree = renderModal({ onSelectInstitution, onClose });
    typeQuery(tree, 'Aka Aouélé');
    tree = renderModal({ onSelectInstitution, onClose });

    const text = collectText(tree);
    expect(text).toContain('Grandes Institutions');
    expect(text).toContain('Le Conseil Économique, Social, Environnemental et Culturel (CESEC)');

    const clickableCards = findElements(
      tree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('CESEC')
    );
    expect(clickableCards.length).toBeGreaterThan(0);
    clickableCards[0].props.onClick();

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSelectInstitution).toHaveBeenCalledWith(
      'Le Conseil Économique, Social, Environnemental et Culturel (CESEC)',
      'NATIONAL'
    );
  });

  it('affiche "ARTCI" et "ANARE-CI" sous Autorités & Régulateurs et déclenche onSelectInstitution(..., "REGULATOR")', () => {
    const onSelectInstitution = vi.fn();
    let tree = renderModal({ onSelectInstitution });

    typeQuery(tree, 'ARTCI');
    tree = renderModal({ onSelectInstitution });
    expect(collectText(tree)).toContain('Autorités & Régulateurs');
    expect(collectText(tree)).toContain('ARTCI');

    const artciCards = findElements(
      tree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('(ARTCI)')
    );
    expect(artciCards.length).toBeGreaterThan(0);
    artciCards[0].props.onClick();
    expect(onSelectInstitution).toHaveBeenCalledWith(
      "Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire (ARTCI)",
      'REGULATOR'
    );

    resetHooks();
    const onSelectAnare = vi.fn();
    let anareTree = renderModal({ onSelectInstitution: onSelectAnare });
    typeQuery(anareTree, 'ANARE-CI');
    anareTree = renderModal({ onSelectInstitution: onSelectAnare });
    expect(collectText(anareTree)).toContain('Autorités & Régulateurs');
    expect(collectText(anareTree)).toContain('ANARE-CI');

    const anareCards = findElements(
      anareTree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('(ANARE-CI)')
    );
    expect(anareCards.length).toBeGreaterThan(0);
    anareCards[0].props.onClick();
    expect(onSelectAnare).toHaveBeenCalledWith(
      "Autorité Nationale de Régulation du Secteur de l'Électricité de Côte d'Ivoire (ANARE-CI)",
      'REGULATOR'
    );
  });

  it('déclenche les callbacks attendus pour MINISTER, MAIRIE et REGION', () => {
    // 1. MINISTER
    const onSelectOfficial = vi.fn();
    let ministerTree = renderModal({ onSelectOfficial });
    typeQuery(ministerTree, 'Mines');
    ministerTree = renderModal({ onSelectOfficial });
    const ministerCards = findElements(
      ministerTree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('MAMADOU SANGAFOWA COULIBALY')
    );
    expect(ministerCards.length).toBeGreaterThan(0);
    ministerCards[0].props.onClick();
    expect(onSelectOfficial).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'gov-008', name: 'M. MAMADOU SANGAFOWA COULIBALY' })
    );

    // 2. MAIRIE
    resetHooks();
    const onSelectMairie = vi.fn();
    let mairieTree = renderModal({ onSelectInstitution: onSelectMairie });
    typeQuery(mairieTree, 'Cocody');
    mairieTree = renderModal({ onSelectInstitution: onSelectMairie });
    const mairieCards = findElements(
      mairieTree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('Cocody') &&
        collectText(el).includes("District d'Abidjan")
    );
    expect(mairieCards.length).toBeGreaterThan(0);
    mairieCards[0].props.onClick();
    expect(onSelectMairie).toHaveBeenCalledWith('Mairie de Cocody', 'MAIRIE');

    // 3. REGION
    resetHooks();
    const onSelectRegion = vi.fn();
    let regionTree = renderModal({ onSelectInstitution: onSelectRegion });
    typeQuery(regionTree, 'Gbêkê');
    regionTree = renderModal({ onSelectInstitution: onSelectRegion });
    const regionCards = findElements(
      regionTree,
      el =>
        el.type === 'div' &&
        typeof el.props?.onClick === 'function' &&
        String(el.props?.className || '').includes('rounded-2xl') &&
        collectText(el).includes('Conseil Régional de Gbêkê')
    );
    expect(regionCards.length).toBeGreaterThan(0);
    regionCards[0].props.onClick();
    expect(onSelectRegion).toHaveBeenCalledWith('Conseil Régional de Gbêkê', 'REGION');
  });
});

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.hoisted(() => {
  if (typeof globalThis.localStorage === 'undefined') {
    const store = new Map<string, string>();
    globalThis.localStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, String(value));
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
      clear: () => {
        store.clear();
      },
      key: (index: number) => Array.from(store.keys())[index] ?? null,
      get length() {
        return store.size;
      },
    } as Storage;
  }
});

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

import { RegulatoryAuthoritiesPage } from '../RegulatoryAuthoritiesPage';
import { REGULATORY_AUTHORITIES_DATA } from '../../../data/regulatoryAuthoritiesData';
import { Institution } from '../../../types';

function collectText(node: any): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(collectText).join(' ');
  if (typeof node === 'object' && node.props) {
    return collectText(node.props.children);
  }
  return '';
}

describe('RegulatoryAuthoritiesPage — Réactivité useMemo aux mises à jour de institutions (A3)', () => {
  beforeEach(() => {
    resetHooks();
  });

  it('met à jour les cartes rendues lorsque la prop institutions change après montage sans toucher aux filtres', () => {
    const initialInstitutions: Institution[] = REGULATORY_AUTHORITIES_DATA.map(item => ({ ...item }));
    const updatedInstitutions: Institution[] = REGULATORY_AUTHORITIES_DATA.map(item =>
      item.id === 'aai-artci'
        ? { ...item, leader_name: 'Mme NOUVELLE DIRECTRICE ARTCI' }
        : { ...item }
    );

    hookState.index = 0;
    const firstRender = RegulatoryAuthoritiesPage({
      onBack: vi.fn(),
      onNavigateToProjects: vi.fn(),
      allProjects: [],
      institutions: initialInstitutions,
    });
    const firstText = collectText(firstRender);
    expect(firstText).toContain('M. LAKOUN OUATTARA');
    expect(firstText).not.toContain('Mme NOUVELLE DIRECTRICE ARTCI');

    // Deuxième rendu sur les mêmes slots de hooks (simulation d'une mise à jour post-montage de `institutions`)
    hookState.index = 0;
    const secondRender = RegulatoryAuthoritiesPage({
      onBack: vi.fn(),
      onNavigateToProjects: vi.fn(),
      allProjects: [],
      institutions: updatedInstitutions,
    });
    const secondText = collectText(secondRender);
    expect(secondText).toContain('Mme NOUVELLE DIRECTRICE ARTCI');
    expect(secondText).not.toContain('M. LAKOUN OUATTARA');
  });
});

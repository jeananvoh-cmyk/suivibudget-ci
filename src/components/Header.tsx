import React from 'react';
import { Search } from 'lucide-react';
import { ActiveTab } from '../types';
import { dataStore } from '../services/dataStore';
import { NATIONAL_INSTITUTIONS_DATA } from '../data/nationalBudgetData';

interface HeaderProps {
  onOpenPrivateSentinel?: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenSendProof?: () => void;
  onOpenSpotlight?: () => void;
  onNavigateToAnnuaireSection?: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onNavigateToAnnuaireSection,
  onOpenPrivateSentinel,
  onOpenSpotlight,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* SUIVI BUDGET CI BRANDING & LOGO */}
          <button
            type="button"
            aria-label="SuiviBudget Côte d’Ivoire — retour à l’accueil"
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
            onClick={() => setActiveTab('home')}
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <svg className="w-8 h-8 text-brand-blue" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 18C8 10 14 6 22 6C18 12 18 18 20 26C14 24 10 22 6 18Z" fill="#0066CC" />
                  <path d="M12 24C15 17 20 14 26 14C23 18 23 22 24 28C19 26 16 25 12 24Z" fill="#F58220" opacity="0.9" />
                </svg>
                <div className="flex items-baseline">
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-brand-blue font-sans">
                    Suivi
                  </span>
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-sans ml-0.5">
                    Budget
                  </span>
                  <div className="flex items-center text-brand-orange ml-1 font-black text-xl">
                    <span>&gt;</span>
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-500 tracking-wider pl-9 -mt-1 uppercase">
                Côte d'Ivoire
              </span>
            </div>
          </button>

          {/* MAIN NAVIGATION TABS */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-8 text-sm font-semibold">
            <button
              onClick={() => setActiveTab('home')}
              className={`py-2 transition-all relative ${
                activeTab === 'home'
                  ? 'text-brand-blue font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-blue'
                  : 'text-slate-700 hover:text-brand-blue'
              }`}
            >
              Accueil
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`py-2 transition-all relative ${
                activeTab === 'projects'
                  ? 'text-brand-blue font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-blue'
                  : 'text-slate-700 hover:text-brand-blue'
              }`}
            >
              Suivi des Projets
            </button>

            {/* Budgets (Annuaire & Dotations) */}
            <div className="relative group py-2">
              <button
                onClick={() => {
                  setActiveTab('institutions');
                  if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('INDEX');
                }}
                className={`transition-all relative flex items-center gap-1.5 ${
                  activeTab === 'institutions'
                    ? 'text-brand-blue font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-blue'
                    : 'text-slate-700 hover:text-brand-blue'
                }`}
              >
                <span>Budgets</span>
                <span className="text-[10px] text-slate-400 group-hover:text-brand-blue transition-transform group-hover:rotate-180">▾</span>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 top-full pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto transition-all duration-200 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2 w-72 space-y-1">
                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('INDEX');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-brand-blue transition-colors flex items-center justify-between"
                  >
                    <span>Vue d'ensemble des Structures</span>
                    <span className="text-[10px] font-black text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">Toutes</span>
                  </button>

                  <div className="h-px bg-slate-100 my-1"></div>

                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('MINISTRIES');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-brand-blue transition-colors flex items-center justify-between"
                  >
                    <span>Ministères (Pouvoir Exécutif)</span>
                    <span className="text-[10px] font-black text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded">35</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('INSTITUTIONS');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors flex items-center justify-between"
                  >
                    <span>Institutions de la République</span>
                    <span className="text-[10px] font-black text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">{NATIONAL_INSTITUTIONS_DATA.length}</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('REGULATORS');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-800 transition-colors flex items-center justify-between"
                  >
                    <span>Autorités & Organes de Régulation</span>
                    <span className="text-[10px] font-black text-indigo-800 bg-indigo-50 px-1.5 py-0.5 rounded">7</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('MUNICIPAL');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors flex items-center justify-between"
                  >
                    <span>Mairies & Communes</span>
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">201</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('institutions');
                      if (onNavigateToAnnuaireSection) onNavigateToAnnuaireSection('REGIONAL');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-amber-50 hover:text-amber-800 transition-colors flex items-center justify-between"
                  >
                    <span>Conseils Régionaux & Districts</span>
                    <span className="text-[10px] font-black text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">33</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('observatory')}
              className={`py-2 transition-all relative flex items-center gap-1.5 ${
                activeTab === 'observatory'
                  ? 'text-brand-blue font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-blue'
                  : 'text-slate-700 hover:text-brand-blue'
              }`}
            >
              <span>Observatoire Citoyen</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`py-2 transition-all relative ${
                activeTab === 'documents'
                  ? 'text-brand-blue font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-blue'
                  : 'text-slate-700 hover:text-brand-blue'
              }`}
            >
              <span>Documents & Lois</span>
            </button>
          </nav>

          {/* RIGHT ACTION: QUICK SPOTLIGHT SEARCH (Ctrl+K) - Displayed on all pages except Home */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {onOpenSpotlight && activeTab !== 'home' && (
              <button
                onClick={onOpenSpotlight}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-all text-xs font-semibold border border-slate-200 shadow-2xs cursor-pointer active:scale-95 animate-in fade-in duration-200"
                title="Recherche rapide de communes, opérations d'investissement, ministères (Raccourci: Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Recherche rapide</span>
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white rounded-md border border-slate-200 text-slate-500 shadow-2xs">Ctrl K</kbd>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

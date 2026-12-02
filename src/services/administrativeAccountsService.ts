import { supabase, isSupabaseConfigured } from './supabase';
import { AdministrativeAccount, CAInvestmentOperation, ProcurementMatch } from '../types';
import type { LocalBudget } from '../types/localBudget';
import { getValidatedPublicBudgetNote } from '../data/localBudgetsReferential';
import { amountPrecision } from '../utils/formatters';
import { hydrateAdministrativeAccountFromRow, sortProcurementMatches } from '../utils/budgetDocumentDryRun';

export async function fetchPublishedLocalBudgets(): Promise<LocalBudget[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await supabase.from('local_budgets').select('*').eq('status', 'PUBLISHED');
  if (error) {
    console.warn("Could not fetch published local budgets:", error.message);
    return [];
  }
  return (data || []).map(row => {
    const totalAmount = row.total_amount != null ? Number(row.total_amount) : null;
    const operatingAmount = row.operating_amount != null ? Number(row.operating_amount) : null;
    const investmentAmount = row.investment_amount != null ? Number(row.investment_amount) : null;
    const rawInternalNote = typeof row.notes === 'string' && row.notes.trim().length > 0 ? row.notes : undefined;
    const validatedPublicNote = getValidatedPublicBudgetNote(
      typeof row.public_note === 'string' ? { public_note: row.public_note } : undefined
    );
    return {
      ...row,
      total_amount: totalAmount,
      operating_amount: operatingAmount,
      investment_amount: investmentAmount,
      operating_percentage:
        totalAmount != null &&
        totalAmount > 0 &&
        operatingAmount != null &&
        amountPrecision(row, 'total_amount') === 'EXACT' &&
        amountPrecision(row, 'operating_amount') === 'EXACT'
          ? (operatingAmount / totalAmount) * 100
          : null,
      investment_percentage:
        totalAmount != null &&
        totalAmount > 0 &&
        investmentAmount != null &&
        amountPrecision(row, 'total_amount') === 'EXACT' &&
        amountPrecision(row, 'investment_amount') === 'EXACT'
          ? (investmentAmount / totalAmount) * 100
          : null,
      public_note: validatedPublicNote ?? undefined,
      internal_note: rawInternalNote,
      sources: [],
      primary_source_label: row.import_provenance?.source?.name || row.document_name,
      primary_source_url: row.import_provenance?.source?.url || row.document_url,
    };
  }) as LocalBudget[];
}

export async function fetchAdministrativeAccounts(institutionId: string): Promise<AdministrativeAccount[]> {
  if (!isSupabaseConfigured()) return [];

  const { data: accounts, error } = await supabase
    .from('administrative_accounts')
    .select('*')
    .eq('institution_id', institutionId)
    .eq('status', 'PUBLISHED')
    .order('fiscal_year', { ascending: false });

  if (error) throw error;
  if (!accounts?.length) return [];

  const caIds = accounts.map(a => a.id);
  const { data: operations, error: opError } = await supabase
    .from('ca_investment_operations')
    .select('*')
    .in('ca_id', caIds)
    .order('source_page', { ascending: true });
  if (opError) throw opError;

  const operationIds = (operations || []).map(o => o.id);
  let matches: any[] = [];
  if (operationIds.length) {
    const { data, error: matchError } = await supabase
      .from('ca_procurement_matches')
      .select('*')
      .in('operation_id', operationIds);
    if (matchError) throw matchError;
    matches = data || [];
  }

  const matchesByOperation = new Map<string, ProcurementMatch[]>();
  for (const match of matches) {
    if (!match.operation_id) continue;
    const list = matchesByOperation.get(match.operation_id) || [];
    list.push(match as ProcurementMatch);
    matchesByOperation.set(match.operation_id, list);
  }

  const operationsByCA = new Map<string, CAInvestmentOperation[]>();
  for (const op of operations || []) {
    const opMatches = sortProcurementMatches(matchesByOperation.get(op.id) || []);
    const mapped: CAInvestmentOperation = {
      ...op,
      planned_amount: op.planned_amount != null ? Number(op.planned_amount) : null,
      executed_amount: op.executed_amount != null ? Number(op.executed_amount) : null,
      procurement_match: opMatches[0],
      procurement_matches: opMatches.length > 0 ? opMatches : undefined,
    } as CAInvestmentOperation;
    const list = operationsByCA.get(op.ca_id) || [];
    list.push(mapped);
    operationsByCA.set(op.ca_id, list);
  }

  return accounts.map(account => hydrateAdministrativeAccountFromRow({
    ...account,
    operations: operationsByCA.get(account.id) || [],
  })) as AdministrativeAccount[];
}

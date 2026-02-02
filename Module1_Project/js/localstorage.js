"use strict";

const STORAGE_KEY = "transactions";
const LEGACY_KEY = "transaction";

const safeParse = (value) => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const loadTransactions = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return safeParse(stored);

  const legacy = localStorage.getItem(LEGACY_KEY);
  if (!legacy) return [];

  const migrated = safeParse(legacy);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
  return migrated;
};

const saveTransactions = (transactions) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export { loadTransactions, saveTransactions };

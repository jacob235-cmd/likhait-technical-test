/**
 * Expense category constants
 */

export const DEFAULT_EXPENSE_CATEGORIES: string[] = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Healthcare",
  "Education",
  "Travel",
  "Personal",
  "Other",
] as const;

export type ExpenseCategory = string;

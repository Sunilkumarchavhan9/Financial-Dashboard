import { INITIAL_TRANSACTIONS } from "./data";
import type { Transaction } from "./types";

export async function fetchMockTransactions(): Promise<Transaction[]> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return INITIAL_TRANSACTIONS.map((transaction) => ({ ...transaction }));
}

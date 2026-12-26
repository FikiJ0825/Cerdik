import type {
  AddTransactionInput,
  MonthlyBalance,
  Transaction,
  TransactionSummaryResult,
  TransactionType,
  UpdateTransactionInput,
} from "@/services/transactionService";
import type { AddContributionResult, CreateGoalInput, Goal, UpdateGoalInput } from "@/services/goalService";
import { buildDemoGoals, buildDemoTransactions, toLocalDateOnly } from "./demoData";
import { resetDemoStorage } from "./demoStorage";

let transactions: Transaction[] = buildDemoTransactions();
let goals: Goal[] = buildDemoGoals();
let nextId = 1;

/** Kembalikan semua data contoh ke kondisi awal. */
export const resetDemoData = () => {
  transactions = buildDemoTransactions();
  goals = buildDemoGoals();
  resetDemoStorage();
};

const newId = (prefix: string) => `${prefix}-baru-${nextId++}`;

const toDateOnly = (input: string | Date) =>
  typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input) ? input : toLocalDateOnly(new Date(input));

const byDateDesc = (a: Transaction, b: Transaction) =>
  b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);

/** Fungsi hitung milik transactionService; dioper masuk supaya tidak ada import melingkar. */
type TransactionHelpers = {
  monthBounds: (month: number, year: number) => { start: string; end: string };
  buildMonthlyBalances: (
    rows: { date: string; type: TransactionType; amount: number }[],
    nowYear: number,
    nowMonth: number,
  ) => MonthlyBalance[];
  summarizeTransactions: (rows: Transaction[]) => TransactionSummaryResult;
};

export function createDemoTransactionService(helpers: TransactionHelpers) {
  const inRange = (start: string, end: string) =>
    transactions.filter((tx) => tx.date >= start && tx.date < end).sort(byDateDesc);

  const getTransactions = async (options: { month?: number; year?: number } = {}): Promise<Transaction[]> => {
    if (typeof options.month !== "number" || typeof options.year !== "number") return [...transactions].sort(byDateDesc);
    const { start, end } = helpers.monthBounds(options.month, options.year);
    return inRange(start, end);
  };

  return {
    getTransactions,

    async addTransaction(data: AddTransactionInput): Promise<Transaction> {
      const created: Transaction = {
        id: newId("demo-tx"),
        type: data.type,
        amount: data.amount,
        category: data.category,
        note: data.note ?? "",
        date: toDateOnly(data.date),
        createdAt: new Date().toISOString(),
      };
      transactions = [...transactions, created];
      return created;
    },

    async getTransactionById(id: string): Promise<Transaction | null> {
      return transactions.find((tx) => tx.id === id) ?? null;
    },

    async updateTransaction(id: string, data: UpdateTransactionInput): Promise<Transaction> {
      const existing = transactions.find((tx) => tx.id === id);
      if (!existing) throw new Error("Transaksi tidak ditemukan.");
      const updated: Transaction = { ...existing, ...data, note: data.note ?? "", date: toDateOnly(data.date) };
      transactions = transactions.map((tx) => (tx.id === id ? updated : tx));
      return updated;
    },

    async getTransactionsInRange(options: { from: Date; to: Date }): Promise<Transaction[]> {
      return inRange(toLocalDateOnly(options.from), toLocalDateOnly(options.to));
    },

    async getCarryOverBalance(month: number, year: number): Promise<number> {
      const { start } = helpers.monthBounds(month, year);
      return transactions
        .filter((tx) => tx.date < start)
        .reduce((sum, tx) => sum + (tx.type === "income" ? tx.amount : -tx.amount), 0);
    },

    async getMonthlyBalances(): Promise<MonthlyBalance[]> {
      const now = new Date();
      return helpers.buildMonthlyBalances(transactions, now.getFullYear(), now.getMonth() + 1);
    },

    async getTransactionSummary(month: number, year: number): Promise<TransactionSummaryResult> {
      return helpers.summarizeTransactions(await getTransactions({ month, year }));
    },

    async deleteTransaction(id: string): Promise<boolean> {
      const before = transactions.length;
      transactions = transactions.filter((tx) => tx.id !== id);
      return transactions.length < before;
    },

    async resetAllTransactions(): Promise<boolean> {
      transactions = [];
      return true;
    },

    async getRecentTransactions(limit: number = 5): Promise<Transaction[]> {
      return [...transactions].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
    },
  };
}

const findGoal = (id: string) => {
  const goal = goals.find((g) => g.id === id);
  if (!goal) throw new Error("Goal tidak ditemukan.");
  return goal;
};

const withCompletion = (goal: Goal): Goal => {
  const isCompleted = goal.currentAmount >= goal.targetAmount;
  return { ...goal, isCompleted, completedAt: isCompleted ? (goal.completedAt ?? new Date().toISOString()) : null };
};

const replaceGoal = (next: Goal) => {
  goals = goals.map((g) => (g.id === next.id ? next : g));
  return next;
};

export const demoGoalService = {
  async createGoal(data: CreateGoalInput): Promise<Goal> {
    const goal: Goal = {
      id: newId("demo-goal"),
      name: data.name,
      emoji: data.emoji,
      targetAmount: data.target_amount,
      currentAmount: 0,
      deadline: toDateOnly(data.deadline),
      note: data.note ?? null,
      isCompleted: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    goals = [...goals, goal];
    return goal;
  },

  async getGoals(includeCompleted = false): Promise<Goal[]> {
    return goals
      .filter((g) => includeCompleted || !g.isCompleted)
      .sort((a, b) => a.deadline.localeCompare(b.deadline));
  },

  async addContribution(goalId: string, amount: number): Promise<AddContributionResult> {
    const current = findGoal(goalId);
    const goal = replaceGoal(withCompletion({ ...current, currentAmount: current.currentAmount + amount }));
    return { goal, isCompleted: goal.isCompleted };
  },

  async updateGoal(id: string, data: UpdateGoalInput): Promise<Goal> {
    return replaceGoal(
      withCompletion({
        ...findGoal(id),
        name: data.name,
        emoji: data.emoji,
        targetAmount: data.target_amount,
        deadline: toDateOnly(data.deadline),
        note: data.note ?? null,
      }),
    );
  },

  async deleteGoal(id: string): Promise<boolean> {
    const before = goals.length;
    goals = goals.filter((g) => g.id !== id);
    return goals.length < before;
  },
};

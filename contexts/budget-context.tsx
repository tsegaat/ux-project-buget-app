"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Category {
  id: string
  name: string
  budgeted: number
  spent: number
  color: string
}

export interface Transaction {
  id: string
  description: string
  amount: number
  category: string
  date: string
  isRecurring: boolean
  recurringFrequency?: "daily" | "weekly" | "monthly"
}

interface BudgetContextType {
  monthlyBudget: number
  setMonthlyBudget: (budget: number) => void
  categories: Category[]
  setCategories: (categories: Category[]) => void
  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, "id">) => void
  deleteTransaction: (id: string) => void
  updateCategorySpent: (categoryId: string, amount: number) => void
  totalSpent: number
  totalBudgeted: number
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined)

const defaultCategories: Category[] = [
  { id: "1", name: "Groceries", budgeted: 500, spent: 0, color: "hsl(var(--chart-1))" },
  { id: "2", name: "Transportation", budgeted: 200, spent: 0, color: "hsl(var(--chart-2))" },
  { id: "3", name: "Entertainment", budgeted: 150, spent: 0, color: "hsl(var(--chart-3))" },
  { id: "4", name: "Utilities", budgeted: 300, spent: 0, color: "hsl(var(--chart-4))" },
  { id: "5", name: "Other", budgeted: 350, spent: 0, color: "hsl(var(--chart-5))" },
]

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(1500)
  const [categories, setCategoriesState] = useState<Category[]>(defaultCategories)
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("budgetData")
    if (stored) {
      const data = JSON.parse(stored)
      setMonthlyBudgetState(data.monthlyBudget || 1500)
      setCategoriesState(data.categories || defaultCategories)
      setTransactions(data.transactions || [])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("budgetData", JSON.stringify({ monthlyBudget, categories, transactions }))
  }, [monthlyBudget, categories, transactions])

  const setMonthlyBudget = (budget: number) => {
    setMonthlyBudgetState(budget)
  }

  const setCategories = (newCategories: Category[]) => {
    setCategoriesState(newCategories)
  }

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    setTransactions((prev) => [newTransaction, ...prev])

    const category = categories.find((c) => c.id === transaction.category)
    if (category) {
      updateCategorySpent(transaction.category, category.spent + transaction.amount)
    }
  }

  const deleteTransaction = (id: string) => {
    const transaction = transactions.find((t) => t.id === id)
    if (transaction) {
      const category = categories.find((c) => c.id === transaction.category)
      if (category) {
        updateCategorySpent(transaction.category, category.spent - transaction.amount)
      }
    }
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  const updateCategorySpent = (categoryId: string, amount: number) => {
    setCategoriesState((prev) =>
      prev.map((cat) => (cat.id === categoryId ? { ...cat, spent: Math.max(0, amount) } : cat)),
    )
  }

  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0)
  const totalBudgeted = categories.reduce((sum, cat) => sum + cat.budgeted, 0)

  return (
    <BudgetContext.Provider
      value={{
        monthlyBudget,
        setMonthlyBudget,
        categories,
        setCategories,
        transactions,
        addTransaction,
        deleteTransaction,
        updateCategorySpent,
        totalSpent,
        totalBudgeted,
      }}
    >
      {children}
    </BudgetContext.Provider>
  )
}

export function useBudget() {
  const context = useContext(BudgetContext)
  if (context === undefined) {
    throw new Error("useBudget must be used within a BudgetProvider")
  }
  return context
}

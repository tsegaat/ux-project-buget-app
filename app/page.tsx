"use client"

import { BudgetProvider, useBudget } from "@/contexts/budget-context"
import { Navigation } from "@/components/navigation"
import { CategoryCard } from "@/components/category-card"
import { SpendingChart } from "@/components/spending-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, TrendingDown, TrendingUp } from "lucide-react"

function DashboardContent() {
  const { monthlyBudget, totalSpent, totalBudgeted, categories } = useBudget()

  const budgetPercentage = totalBudgeted > 0 ? (totalSpent / totalBudgeted) * 100 : 0
  const remaining = Math.max(0, totalBudgeted - totalSpent)
  const isOverBudget = totalSpent > totalBudgeted

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-balance text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Track your monthly spending and budget progress</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">${totalBudgeted.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground mt-1">Monthly allocation</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">${totalSpent.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground mt-1">{budgetPercentage.toFixed(0)}% of budget</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                <AlertCircle className={cn("h-4 w-4", isOverBudget ? "text-destructive" : "text-success")} />
              </CardHeader>
              <CardContent>
                <div className={cn("text-3xl font-bold", isOverBudget ? "text-destructive" : "text-success")}>
                  ${remaining.toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {isOverBudget ? "Over budget" : "Available to spend"}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Overall Budget Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalSpent.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">of ${totalBudgeted.toFixed(2)} budgeted</div>
                </div>
                <div
                  className={cn("text-lg font-semibold", isOverBudget ? "text-destructive" : "text-muted-foreground")}
                >
                  {budgetPercentage.toFixed(0)}%
                </div>
              </div>
              <Progress
                value={Math.min(budgetPercentage, 100)}
                className="h-3"
                indicatorClassName={isOverBudget ? "bg-destructive" : undefined}
              />
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Categories</h2>
              <div className="grid gap-4">
                {categories.map((category) => (
                  <CategoryCard key={category.id} {...category} />
                ))}
              </div>
            </div>

            <div>
              <SpendingChart />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

export default function DashboardPage() {
  return (
    <BudgetProvider>
      <DashboardContent />
    </BudgetProvider>
  )
}

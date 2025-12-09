"use client"

import { BudgetProvider, useBudget } from "@/contexts/budget-context"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle } from "lucide-react"

function AnalyticsContent() {
  const { categories, transactions, totalSpent, totalBudgeted } = useBudget()

  const monthlyData = [
    { month: "Jan", spent: 1200, budget: 1500 },
    { month: "Feb", spent: 1400, budget: 1500 },
    { month: "Mar", spent: 1100, budget: 1500 },
    { month: "Apr", spent: 1600, budget: 1500 },
    { month: "May", spent: 1350, budget: 1500 },
    { month: "Jun", spent: totalSpent, budget: totalBudgeted },
  ]

  const categoryAnalytics = categories.map((cat) => ({
    name: cat.name,
    spent: cat.spent,
    budgeted: cat.budgeted,
    color: cat.color,
  }))

  const topSpendingCategories = [...categories].sort((a, b) => b.spent - a.spent).slice(0, 3)

  const insights = []

  const overBudgetCategories = categories.filter((cat) => cat.spent > cat.budgeted)
  if (overBudgetCategories.length > 0) {
    insights.push({
      type: "warning",
      title: "Over Budget Categories",
      description: `${overBudgetCategories.map((c) => c.name).join(", ")} exceeded budget`,
    })
  }

  const avgSpending = monthlyData.slice(0, 5).reduce((sum, m) => sum + m.spent, 0) / 5
  if (totalSpent > avgSpending * 1.2) {
    insights.push({
      type: "alert",
      title: "Higher Spending",
      description: "Spending is 20% above your average this month",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-balance text-foreground">Analytics</h1>
            <p className="text-muted-foreground mt-1">Track spending trends and insights over time</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Average Spending</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">${avgSpending.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground mt-1">Per month (last 6 months)</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Top Category</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{topSpendingCategories[0]?.name || "N/A"}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  ${topSpendingCategories[0]?.spent.toFixed(2) || "0.00"} spent
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Transactions</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{transactions.length}</div>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Spending Trend (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="spent" stroke="hsl(var(--primary))" strokeWidth={2} name="Spent" />
                  <Line
                    type="monotone"
                    dataKey="budget"
                    stroke="hsl(var(--success))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Budget"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryAnalytics}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="budgeted" fill="hsl(var(--muted))" name="Budget" />
                  <Bar dataKey="spent" fill="hsl(var(--primary))" name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {insights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Insights & Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted">
                      <AlertTriangle
                        className={cn(
                          "h-5 w-5 mt-0.5",
                          insight.type === "warning" ? "text-warning" : "text-destructive",
                        )}
                      />
                      <div>
                        <div className="font-medium text-foreground">{insight.title}</div>
                        <div className="text-sm text-muted-foreground mt-1">{insight.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

export default function AnalyticsPage() {
  return (
    <BudgetProvider>
      <AnalyticsContent />
    </BudgetProvider>
  )
}

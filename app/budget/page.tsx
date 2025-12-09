"use client"

import { useState } from "react"
import { BudgetProvider, useBudget } from "@/contexts/budget-context"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Pencil, Trash2 } from "lucide-react"

function BudgetContent() {
  const { monthlyBudget, setMonthlyBudget, categories, setCategories } = useBudget()
  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetInput, setBudgetInput] = useState(monthlyBudget.toString())
  const [newCategory, setNewCategory] = useState({ name: "", budgeted: "" })

  const handleSaveBudget = () => {
    const value = Number.parseFloat(budgetInput)
    if (!isNaN(value) && value >= 0) {
      setMonthlyBudget(value)
      setEditingBudget(false)
    }
  }

  const handleUpdateCategory = (id: string, budgeted: number) => {
    setCategories(categories.map((cat) => (cat.id === id ? { ...cat, budgeted: Math.max(0, budgeted) } : cat)))
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id))
  }

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.budgeted) {
      const budgeted = Number.parseFloat(newCategory.budgeted)
      if (!isNaN(budgeted) && budgeted >= 0) {
        const colors = [
          "hsl(var(--chart-1))",
          "hsl(var(--chart-2))",
          "hsl(var(--chart-3))",
          "hsl(var(--chart-4))",
          "hsl(var(--chart-5))",
        ]
        setCategories([
          ...categories,
          {
            id: Date.now().toString(),
            name: newCategory.name,
            budgeted,
            spent: 0,
            color: colors[categories.length % colors.length],
          },
        ])
        setNewCategory({ name: "", budgeted: "" })
      }
    }
  }

  const totalBudgeted = categories.reduce((sum, cat) => sum + cat.budgeted, 0)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-balance text-foreground">Budget Setup</h1>
            <p className="text-muted-foreground mt-1">Configure your monthly budget and category allocations</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Budget</CardTitle>
            </CardHeader>
            <CardContent>
              {editingBudget ? (
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Label htmlFor="monthly-budget" className="sr-only">
                      Monthly Budget
                    </Label>
                    <Input
                      id="monthly-budget"
                      type="number"
                      value={budgetInput}
                      onChange={(e) => setBudgetInput(e.target.value)}
                      placeholder="Enter monthly budget"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <Button onClick={handleSaveBudget}>Save</Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditingBudget(false)
                      setBudgetInput(monthlyBudget.toString())
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-foreground">${monthlyBudget.toFixed(2)}</div>
                    <p className="text-sm text-muted-foreground mt-1">Total monthly budget</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setEditingBudget(true)}>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category Budgets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card"
                  >
                    <div className="h-4 w-4 rounded-full flex-shrink-0" style={{ backgroundColor: category.color }} />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground">{category.name}</div>
                      <div className="text-sm text-muted-foreground">${category.spent.toFixed(2)} spent</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Label htmlFor={`budget-${category.id}`} className="sr-only">
                          Budget for {category.name}
                        </Label>
                        <span className="text-sm text-muted-foreground">$</span>
                        <Input
                          id={`budget-${category.id}`}
                          type="number"
                          value={category.budgeted}
                          onChange={(e) => handleUpdateCategory(category.id, Number.parseFloat(e.target.value) || 0)}
                          className="w-24"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteCategory(category.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="font-medium text-foreground">Total Allocated</span>
                  <span className="font-bold text-foreground">${totalBudgeted.toFixed(2)}</span>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Add New Category</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Category name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Budget"
                      value={newCategory.budgeted}
                      onChange={(e) =>
                        setNewCategory({
                          ...newCategory,
                          budgeted: e.target.value,
                        })
                      }
                      className="w-32"
                      min="0"
                      step="0.01"
                    />
                    <Button onClick={handleAddCategory}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default function BudgetPage() {
  return (
    <BudgetProvider>
      <BudgetContent />
    </BudgetProvider>
  )
}

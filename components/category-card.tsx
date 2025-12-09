import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface CategoryCardProps {
  name: string
  budgeted: number
  spent: number
  color: string
}

export function CategoryCard({ name, budgeted, spent, color }: CategoryCardProps) {
  const percentage = budgeted > 0 ? (spent / budgeted) * 100 : 0
  const remaining = Math.max(0, budgeted - spent)
  const isOverBudget = spent > budgeted

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">{name}</CardTitle>
          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-2xl font-bold text-foreground">${spent.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">of ${budgeted.toFixed(2)}</div>
          </div>
          <div className="text-right">
            <div className={cn("text-sm font-semibold", isOverBudget ? "text-destructive" : "text-success")}>
              ${remaining.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">remaining</div>
          </div>
        </div>
        <Progress
          value={Math.min(percentage, 100)}
          className="h-2"
          indicatorClassName={isOverBudget ? "bg-destructive" : undefined}
        />
        <div className="text-xs text-muted-foreground text-right">{percentage.toFixed(0)}% used</div>
      </CardContent>
    </Card>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

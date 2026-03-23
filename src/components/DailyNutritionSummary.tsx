import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { DAILY_TARGETS, MealSlot, MealType, MEAL_TYPES } from '@/data/meals';
import { Flame, Beef, Wheat, Droplets, Target } from 'lucide-react';

interface DailyNutritionSummaryProps {
  dayMeals: Record<MealType, MealSlot>;
  dayName: string;
}

export function DailyNutritionSummary({ dayMeals, dayName }: DailyNutritionSummaryProps) {
  const totals = MEAL_TYPES.reduce(
    (acc, type) => {
      const meal = dayMeals[type].alternatives[dayMeals[type].current];
      return {
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat,
      };
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const metrics = [
    {
      label: 'Calories',
      value: totals.calories,
      target: DAILY_TARGETS.calories,
      unit: 'kcal',
      icon: Flame,
      color: 'text-orange-500',
      progressColor: 'bg-orange-500',
    },
    {
      label: 'Protein',
      value: totals.protein,
      target: DAILY_TARGETS.protein,
      unit: 'g',
      icon: Beef,
      color: 'text-[hsl(200,70%,50%)]',
      progressColor: 'bg-[hsl(200,70%,50%)]',
    },
    {
      label: 'Carbs',
      value: totals.carbs,
      target: DAILY_TARGETS.carbs,
      unit: 'g',
      icon: Wheat,
      color: 'text-[hsl(40,90%,55%)]',
      progressColor: 'bg-[hsl(40,90%,55%)]',
    },
    {
      label: 'Fat',
      value: totals.fat,
      target: DAILY_TARGETS.fat,
      unit: 'g',
      icon: Droplets,
      color: 'text-[hsl(350,70%,55%)]',
      progressColor: 'bg-[hsl(350,70%,55%)]',
    },
  ];

  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          {dayName} Nutrition Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {metrics.map((m) => {
          const pct = Math.min(Math.round((m.value / m.target) * 100), 100);
          const over = m.value > m.target;
          return (
            <div key={m.label} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <m.icon className={`h-3.5 w-3.5 ${m.color}`} />
                  <span className="text-xs font-medium">{m.label}</span>
                </div>
                <span className={`text-xs font-semibold ${over ? 'text-red-500' : 'text-foreground'}`}>
                  {m.value} / {m.target} {m.unit}
                </span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${over ? 'bg-red-400' : m.progressColor}`}
                  style={{ width: `${Math.min((m.value / m.target) * 100, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

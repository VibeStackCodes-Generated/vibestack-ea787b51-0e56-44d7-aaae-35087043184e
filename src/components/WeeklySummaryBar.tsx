import { Card, CardContent } from '@/components/ui/card';
import { DAILY_TARGETS, DAYS, MEAL_TYPES, MealSlot, MealType, DayOfWeek } from '@/data/meals';
import { TrendingUp, Flame, Beef, Wheat, Droplets } from 'lucide-react';

interface WeeklySummaryBarProps {
  plan: Record<DayOfWeek, Record<MealType, MealSlot>>;
}

export function WeeklySummaryBar({ plan }: WeeklySummaryBarProps) {
  const weeklyTotals = DAYS.reduce(
    (acc, day) => {
      MEAL_TYPES.forEach((type) => {
        const slot = plan[day][type];
        const meal = slot.alternatives[slot.current];
        acc.calories += meal.calories;
        acc.protein += meal.protein;
        acc.carbs += meal.carbs;
        acc.fat += meal.fat;
      });
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const avgCalories = Math.round(weeklyTotals.calories / 7);
  const calorieDiff = avgCalories - DAILY_TARGETS.calories;

  const stats = [
    {
      label: 'Weekly Calories',
      value: weeklyTotals.calories.toLocaleString(),
      unit: 'kcal',
      icon: Flame,
      color: 'text-orange-500',
      bg: 'bg-orange-50',
    },
    {
      label: 'Avg Daily',
      value: avgCalories.toLocaleString(),
      unit: 'kcal',
      icon: TrendingUp,
      color: Math.abs(calorieDiff) < 100 ? 'text-primary' : calorieDiff > 0 ? 'text-red-500' : 'text-amber-500',
      bg: Math.abs(calorieDiff) < 100 ? 'bg-emerald-50' : calorieDiff > 0 ? 'bg-red-50' : 'bg-amber-50',
    },
    {
      label: 'Avg Protein',
      value: Math.round(weeklyTotals.protein / 7),
      unit: 'g/day',
      icon: Beef,
      color: 'text-[hsl(200,70%,50%)]',
      bg: 'bg-blue-50',
    },
    {
      label: 'Avg Carbs',
      value: Math.round(weeklyTotals.carbs / 7),
      unit: 'g/day',
      icon: Wheat,
      color: 'text-[hsl(40,90%,55%)]',
      bg: 'bg-amber-50',
    },
    {
      label: 'Avg Fat',
      value: Math.round(weeklyTotals.fat / 7),
      unit: 'g/day',
      icon: Droplets,
      color: 'text-[hsl(350,70%,55%)]',
      bg: 'bg-rose-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((s) => (
        <Card key={s.label} className="border-border/60">
          <CardContent className="p-3 flex items-center gap-3">
            <div className={`p-2 rounded-lg ${s.bg}`}>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <div>
              <div className="text-lg font-bold leading-tight">
                {s.value}
                <span className="text-xs font-normal text-muted-foreground ml-1">{s.unit}</span>
              </div>
              <div className="text-[10px] text-muted-foreground">{s.label}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

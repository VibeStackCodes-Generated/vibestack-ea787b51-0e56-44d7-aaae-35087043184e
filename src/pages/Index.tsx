import { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MealCard } from '@/components/MealCard';
import { MealDetailDialog } from '@/components/MealDetailDialog';
import { DailyNutritionSummary } from '@/components/DailyNutritionSummary';
import { WeeklySummaryBar } from '@/components/WeeklySummaryBar';
import {
  generateWeeklyPlan,
  DAYS,
  MEAL_TYPES,
  DayOfWeek,
  MealType,
  Meal,
  MealSlot,
} from '@/data/meals';
import { Salad, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: '🌅 Breakfast',
  lunch: '☀️ Lunch',
  dinner: '🌙 Dinner',
};

export default function Index() {
  const [plan, setPlan] = useState(() => generateWeeklyPlan());
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Mon');
  const [detailMeal, setDetailMeal] = useState<Meal | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSwap = useCallback(
    (day: DayOfWeek, mealType: MealType) => {
      setPlan((prev) => {
        const newPlan = { ...prev };
        const slot = { ...newPlan[day][mealType] };
        slot.current = (slot.current + 1) % slot.alternatives.length;
        newPlan[day] = { ...newPlan[day], [mealType]: slot };
        return newPlan;
      });
      toast.success('Meal swapped!', {
        description: 'Your meal plan has been updated.',
        duration: 2000,
      });
    },
    []
  );

  const handleMealClick = useCallback((meal: Meal) => {
    setDetailMeal(meal);
    setDialogOpen(true);
  }, []);

  const selectedDayIndex = DAYS.indexOf(selectedDay);

  const navigateDay = useCallback(
    (dir: -1 | 1) => {
      const newIndex = (selectedDayIndex + dir + 7) % 7;
      setSelectedDay(DAYS[newIndex]);
    },
    [selectedDayIndex]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/60">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-xl p-2">
              <Salad className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">FitPlate</h1>
              <p className="text-[10px] text-muted-foreground">Weekly Meal Planner</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="hidden sm:flex items-center gap-1.5">
              <CalendarDays className="h-3 w-3" />
              Week of Mar 24
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setPlan(generateWeeklyPlan());
                toast.success('Plan regenerated!', { description: 'Fresh meals for the week.' });
              }}
            >
              New Plan
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 py-6 space-y-6">
        {/* Weekly Summary */}
        <WeeklySummaryBar plan={plan} />

        {/* Day Selector */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigateDay(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Tabs
            value={selectedDay}
            onValueChange={(v) => setSelectedDay(v as DayOfWeek)}
            className="flex-1"
          >
            <TabsList className="w-full grid grid-cols-7 h-10">
              {DAYS.map((day) => (
                <TabsTrigger
                  key={day}
                  value={day}
                  className="text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  {day}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigateDay(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Main Content: Grid + Nutrition Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Meal Grid - Desktop: full week, Mobile: selected day */}
          <div className="lg:col-span-3">
            {/* Desktop: Full Week Grid */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS.map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`text-center text-xs font-semibold py-1.5 rounded-md transition-colors ${
                      day === selectedDay
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              {MEAL_TYPES.map((mealType) => (
                <div key={mealType} className="mb-3">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 pl-1">
                    {MEAL_TYPE_LABELS[mealType]}
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {DAYS.map((day) => {
                      const slot = plan[day][mealType];
                      const meal = slot.alternatives[slot.current];
                      return (
                        <MealCard
                          key={`${day}-${mealType}-${meal.id}`}
                          meal={meal}
                          mealType={mealType}
                          onSwap={() => handleSwap(day, mealType)}
                          onClick={() => handleMealClick(meal)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile: Selected Day Only */}
            <div className="lg:hidden space-y-4">
              <h2 className="text-lg font-bold">{selectedDay}'s Meals</h2>
              {MEAL_TYPES.map((mealType) => {
                const slot = plan[selectedDay][mealType];
                const meal = slot.alternatives[slot.current];
                return (
                  <div key={mealType}>
                    <div className="text-sm font-semibold text-muted-foreground mb-2">
                      {MEAL_TYPE_LABELS[mealType]}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <MealCard
                        meal={meal}
                        mealType={mealType}
                        onSwap={() => handleSwap(selectedDay, mealType)}
                        onClick={() => handleMealClick(meal)}
                      />
                      {/* Show alternatives faded */}
                      {slot.alternatives
                        .filter((_, i) => i !== slot.current)
                        .map((alt) => (
                          <div key={alt.id} className="opacity-40 hover:opacity-70 transition-opacity">
                            <MealCard
                              meal={alt}
                              mealType={mealType}
                              onSwap={() => handleSwap(selectedDay, mealType)}
                              onClick={() => handleMealClick(alt)}
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Nutrition Summary */}
          <div className="lg:col-span-1 space-y-4">
            <DailyNutritionSummary
              dayMeals={plan[selectedDay]}
              dayName={selectedDay}
            />

            {/* Macro Legend */}
            <div className="bg-card rounded-lg border border-border/60 p-4 space-y-3">
              <h3 className="text-xs font-semibold text-foreground">Macro Legend</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'hsl(200, 70%, 50%)' }} />
                  <span className="text-muted-foreground">Protein</span>
                  <span className="ml-auto font-medium">4 kcal/g</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'hsl(40, 90%, 55%)' }} />
                  <span className="text-muted-foreground">Carbohydrates</span>
                  <span className="ml-auto font-medium">4 kcal/g</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'hsl(350, 70%, 55%)' }} />
                  <span className="text-muted-foreground">Fat</span>
                  <span className="ml-auto font-medium">9 kcal/g</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h3 className="text-xs font-semibold text-primary mb-2">💡 Nutrition Tip</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Aim for 1.6-2.2g of protein per kg of body weight for optimal muscle recovery. Spread your protein intake evenly across all three meals.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Meal Detail Dialog */}
      <MealDetailDialog
        meal={detailMeal}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}

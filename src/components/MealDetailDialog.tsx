import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MacroBar } from './MacroBar';
import { Meal } from '@/data/meals';
import { Clock, Flame, Beef, Wheat, Droplets } from 'lucide-react';

interface MealDetailDialogProps {
  meal: Meal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MealDetailDialog({ meal, open, onOpenChange }: MealDetailDialogProps) {
  if (!meal) return null;

  const total = meal.protein + meal.carbs + meal.fat;
  const proteinPct = Math.round((meal.protein / total) * 100);
  const carbsPct = Math.round((meal.carbs / total) * 100);
  const fatPct = 100 - proteinPct - carbsPct;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto p-0">
        <div className="relative h-48 overflow-hidden rounded-t-lg">
          <img
            src={`https://img.vibestack.site/s/${encodeURIComponent(meal.image)}/800/400`}
            alt={meal.name}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-xl font-bold text-white">{meal.name}</h2>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex gap-3">
            <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5">
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              {meal.calories} kcal
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              {meal.prepTime} min
            </Badge>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Macro Breakdown</h3>
            <MacroBar protein={meal.protein} carbs={meal.carbs} fat={meal.fat} height={10} />
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <Beef className="h-4 w-4 mx-auto mb-1" style={{ color: 'hsl(200, 70%, 50%)' }} />
                <div className="text-lg font-bold" style={{ color: 'hsl(200, 70%, 50%)' }}>{meal.protein}g</div>
                <div className="text-[10px] text-muted-foreground">Protein ({proteinPct}%)</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <Wheat className="h-4 w-4 mx-auto mb-1" style={{ color: 'hsl(40, 90%, 55%)' }} />
                <div className="text-lg font-bold" style={{ color: 'hsl(40, 90%, 55%)' }}>{meal.carbs}g</div>
                <div className="text-[10px] text-muted-foreground">Carbs ({carbsPct}%)</div>
              </div>
              <div className="bg-rose-50 rounded-lg p-3 text-center">
                <Droplets className="h-4 w-4 mx-auto mb-1" style={{ color: 'hsl(350, 70%, 55%)' }} />
                <div className="text-lg font-bold" style={{ color: 'hsl(350, 70%, 55%)' }}>{meal.fat}g</div>
                <div className="text-[10px] text-muted-foreground">Fat ({fatPct}%)</div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Ingredients</h3>
            <ul className="space-y-2">
              {meal.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {ing.name}
                  </span>
                  <span className="text-muted-foreground font-medium">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-foreground mb-2">Nutrition per Serving</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Calories</span>
                <span className="font-medium">{meal.calories} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Protein</span>
                <span className="font-medium">{meal.protein}g</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Carbs</span>
                <span className="font-medium">{meal.carbs}g</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fat</span>
                <span className="font-medium">{meal.fat}g</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fiber (est.)</span>
                <span className="font-medium">{Math.round(meal.carbs * 0.15)}g</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Prep Time</span>
                <span className="font-medium">{meal.prepTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

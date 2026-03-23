import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MacroBar } from './MacroBar';
import { Meal } from '@/data/meals';
import { RefreshCw, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MealCardProps {
  meal: Meal;
  onSwap: () => void;
  onClick: () => void;
  mealType: string;
}

const mealTypeColors: Record<string, string> = {
  breakfast: 'bg-amber-100 text-amber-700',
  lunch: 'bg-emerald-100 text-emerald-700',
  dinner: 'bg-indigo-100 text-indigo-700',
};

export function MealCard({ meal, onSwap, onClick, mealType }: MealCardProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={meal.id}
        initial={{ opacity: 0, scale: 0.95, y: 5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -5 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <Card
          className="group cursor-pointer hover:shadow-lg hover:shadow-primary/10 transition-all duration-200 border-border/60 hover:border-primary/30 overflow-hidden h-full"
          onClick={onClick}
        >
          <div className="relative h-24 overflow-hidden">
            <img
              src={`https://img.vibestack.site/s/${encodeURIComponent(meal.image)}/400/200`}
              alt={meal.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <span className={`absolute top-2 left-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${mealTypeColors[mealType]}`}>
              {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-1.5 right-1.5 h-6 w-6 bg-white/80 hover:bg-white text-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                onSwap();
              }}
            >
              <RefreshCw className="h-3 w-3" />
            </Button>
          </div>
          <div className="p-2.5 space-y-1.5">
            <h4 className="text-xs font-semibold leading-tight line-clamp-2 min-h-[2rem]">
              {meal.name}
            </h4>
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Flame className="h-3 w-3 text-orange-500" />
              <span className="font-medium text-foreground">{meal.calories}</span>
              <span>kcal</span>
            </div>
            <MacroBar protein={meal.protein} carbs={meal.carbs} fat={meal.fat} height={5} />
            <div className="flex justify-between text-[9px] text-muted-foreground">
              <span>P:{meal.protein}g</span>
              <span>C:{meal.carbs}g</span>
              <span>F:{meal.fat}g</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

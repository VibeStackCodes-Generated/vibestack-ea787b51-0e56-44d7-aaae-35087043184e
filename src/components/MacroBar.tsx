import { useMemo } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface MacroBarProps {
  protein: number;
  carbs: number;
  fat: number;
  height?: number;
}

export function MacroBar({ protein, carbs, fat, height = 6 }: MacroBarProps) {
  const total = protein + carbs + fat;
  const pPct = useMemo(() => Math.round((protein / total) * 100), [protein, total]);
  const cPct = useMemo(() => Math.round((carbs / total) * 100), [carbs, total]);
  const fPct = useMemo(() => 100 - pPct - cPct, [pPct, cPct]);

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className="w-full rounded-full overflow-hidden flex cursor-pointer"
            style={{ height: `${height}px` }}
          >
            <div
              className="transition-all duration-300"
              style={{ width: `${pPct}%`, backgroundColor: 'hsl(200, 70%, 50%)' }}
            />
            <div
              className="transition-all duration-300"
              style={{ width: `${cPct}%`, backgroundColor: 'hsl(40, 90%, 55%)' }}
            />
            <div
              className="transition-all duration-300"
              style={{ width: `${fPct}%`, backgroundColor: 'hsl(350, 70%, 55%)' }}
            />
          </div>
        </TooltipTrigger>
        <TooltipContent className="text-xs">
          <div className="flex gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(200, 70%, 50%)' }} />
              P: {protein}g
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(40, 90%, 55%)' }} />
              C: {carbs}g
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(350, 70%, 55%)' }} />
              F: {fat}g
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

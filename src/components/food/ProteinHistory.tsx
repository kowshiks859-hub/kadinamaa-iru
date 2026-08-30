import React from 'react';
import { useApp } from '../../context/AppContext';

export const ProteinHistory: React.FC = () => {
  const { getHistoricalData, todayNutrition } = useApp();
  const history = getHistoricalData();

  return (
    <div className="mt-4">
      <h3 className="font-comic text-sm uppercase tracking-wider text-stone-900 mb-2 flex items-center gap-1.5 px-1">
        <span className="w-2 h-2 rounded-full bg-comic-red animate-pulse"></span>
        Daily Protein History
      </h3>
      
      {/* Horizontal scroll container */}
      <div className="flex overflow-x-auto gap-3 pb-2 px-1 scrollbar-hide snap-x">
        {history.length === 0 ? (
           <p className="text-xs text-stone-500 italic">No history yet.</p>
        ) : (
          history.map((record, idx) => {
            // Recalculate protein if it's today's record since record.loggedFoods might not be aggregated, 
            // but actually we have todayNutrition for today!
            const isToday = record.date === new Date().toISOString().split('T')[0];
            const protein = isToday 
               ? todayNutrition.protein 
               : record.loggedFoods.filter(f => f.consumed).reduce((acc, f) => acc + f.protein, 0);

            return (
              <div 
                key={record.date} 
                className={`snap-center flex-shrink-0 w-24 p-2 rounded-xl border-2 border-comic-black flex flex-col items-center justify-center comic-shadow-sm ${isToday ? 'bg-comic-yellow' : 'bg-white'}`}
              >
                <span className="font-comic text-[10px] uppercase font-bold text-stone-600 mb-1">
                  Day {record.dayNumber}
                </span>
                <span className="font-black text-lg text-stone-900 leading-none">
                  {Math.round(protein)}<span className="text-xs">g</span>
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, getDate } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function Calendar() {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  
  // Mock events for the current month (e.g., 10th, 15th, 25th)
  const eventDays = [10, 15, 25, 28];

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const hasEvent = (day: Date) => {
    return isSameMonth(day, monthStart) && eventDays.includes(getDate(day));
  };

  return (
    <div className="w-full max-w-md mx-auto theme-card theme-border border theme-radius overflow-hidden theme-shadow">
      <div className="flex items-center justify-between p-4 border-b theme-border">
        <h2 className="text-lg font-semibold">
          {format(currentDate, 'yyyy年 M月')}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={prevMonth}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextMonth}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 text-center border-b theme-border">
        {['日', '月', '火', '水', '木', '金', '土'].map((day) => (
          <div key={day} className="py-2 text-xs font-medium opacity-50 uppercase">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7">
        {calendarDays.map((day, idx) => (
          <div
            key={day.toString()}
            className={cn(
              "h-14 border-b border-r theme-border flex flex-col items-center justify-center relative transition-colors hover:bg-black/5 cursor-pointer",
              !isSameMonth(day, monthStart) && "opacity-20",
              isSameDay(day, new Date()) && "bg-primary/10"
            )}
          >
            <div className={cn(
              "w-8 h-8 flex items-center justify-center rounded-full transition-all",
              hasEvent(day) && "border-2 border-primary theme-primary font-bold",
              isSameDay(day, new Date()) && !hasEvent(day) && "bg-primary text-white font-bold"
            )}>
              <span className="text-sm">
                {format(day, 'd')}
              </span>
            </div>
            {isSameDay(day, new Date()) && (
              <div className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

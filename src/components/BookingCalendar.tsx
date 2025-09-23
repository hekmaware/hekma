import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface BookingCalendarProps {
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  bookedDates: Date[];
}

export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDate,
  onDateSelect,
  bookedDates
}) => {
  const isDateBooked = (date: Date) => {
    return bookedDates.some(bookedDate => 
      bookedDate.toDateString() === date.toDateString()
    );
  };

  const isDateDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today || isDateBooked(date);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-background to-accent">
      <div className="text-center mb-4">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Choisissez votre date
        </h3>
        <p className="text-muted-foreground text-sm">
          Les dates en gris sont déjà réservées
        </p>
      </div>
      
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={onDateSelect}
        disabled={isDateDisabled}
        className={cn("mx-auto pointer-events-auto")}
        classNames={{
          months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium",
          nav: "space-x-1 flex items-center",
          nav_button: cn(
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-primary/20 hover:border-primary rounded-md hover:bg-primary/10"
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-primary/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
          day: cn(
            "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-md hover:bg-accent/50 transition-colors",
            "hover:scale-105 transition-transform duration-200"
          ),
          day_selected: "bg-gradient-to-br from-primary to-primary-light text-primary-foreground hover:from-primary hover:to-primary-light focus:from-primary focus:to-primary-light",
          day_today: "bg-accent text-accent-foreground font-semibold",
          day_outside: "text-muted-foreground opacity-50",
          day_disabled: "text-muted-foreground opacity-50 cursor-not-allowed hover:bg-transparent hover:scale-100",
          day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
          day_hidden: "invisible",
        }}
      />
      
      <div className="mt-4 text-center text-sm text-muted-foreground">
        {selectedDate && (
          <p className="text-primary font-medium">
            Date sélectionnée: {selectedDate.toLocaleDateString('fr-FR')}
          </p>
        )}
      </div>
    </Card>
  );
};
import React, { useState } from "react";
import { format, parseISO, isValid } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";


interface DatePickerProps {
    date: string | null;
    setDate: (newDate: string) => void;
    label: string;
}

export default function DatePicker({ date, setDate, label }: DatePickerProps) {
    const [open, setOpen] = useState(false);
    const handleDateChange = (selectedDate: Date | undefined) => {
        if (selectedDate) {
            const formattedDate = format(selectedDate, "yyyy-MM-dd");
            setDate(formattedDate);
            setOpen(false); // close popover after select
        }
    };

    let buttonText: React.ReactNode = <span>{label}</span>;
    let selectedDate: Date | undefined = undefined;

    if (date) {
        try {
            const parsed = parseISO(date);
            if (isValid(parsed)) {
                buttonText = format(parsed, "dd-MM-yyyy");
                selectedDate = parsed;
            }
        } catch (e) {
            // ignore invalid date
        }
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant={"outline"}
                    size="input"
                    className={cn(
                        "w-full justify-start text-left font-normal dark:bg-gray-900 dark:hover:bg-gray-900 focus:ring-1 focus:ring-indigo-500",
                        !date && "dark:text-gray-400"
                    )}
                >
                    <CalendarIcon />
                    {buttonText}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateChange}
                />
            </PopoverContent>
        </Popover>
    );
}

'use client';

import { AlertCircle, Check, ChevronDown } from 'lucide-react';
import * as React from 'react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type ComboboxOption = {
    value: string;
    label: string;
};

interface DynamicComboboxProps {
    options: ComboboxOption[];
    value?: string;
    onChange: (value: string) => void;
    name?: string;
    error?: string;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    className?: string;
    popoverClassName?: string;
    label?: string;
    disabled?: boolean;
}

export function ComboboxField({
    label,
    options,
    value,
    onChange,
    name,
    error,
    placeholder = 'Select an option...',
    searchPlaceholder = 'Search...',
    emptyMessage = 'No option found.',
    className,
    popoverClassName,
    disabled = false,
}: DynamicComboboxProps) {
    const [open, setOpen] = React.useState(false);

    const selectedOption = options.find((option) => option.value === value);

    const handleSelect = React.useCallback(
        (selectedValue: string) => {
            const option = options.find((opt) => opt.value === selectedValue);
            if (option) {
                onChange(option.value === value ? '' : option.value);
                setOpen(false);
            }
        },
        [options, value, onChange],
    );

    const handleOpenChange = React.useCallback((newOpen: boolean) => {
        setOpen(newOpen);
    }, []);

    return (
        <div className={cn('flex w-full flex-col gap-0.5', className)}>
            {label && (
                <Label htmlFor={name} className="pb-2 truncate capitalize">
                    {label}
                </Label>
            )}
            <Popover open={open} onOpenChange={handleOpenChange} modal={false}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        name={name}
                        aria-expanded={open}
                        aria-invalid={!!error}
                        disabled={disabled}
                        title={selectedOption?.label}
                        className={cn(
                            'w-full justify-between',
                            error && 'border-destructive text-destructive focus:ring-destructive',
                            !selectedOption?.label && 'text-muted-foreground',
                        )}
                    >
                        <span className="truncate">{selectedOption?.label || placeholder}</span>
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className={cn('p-0', popoverClassName)} style={{ width: 'var(--radix-popover-trigger-width)' }} align="start">
                    <Command>
                        <CommandInput placeholder={searchPlaceholder} />
                        <CommandList className="max-h-60">
                            <CommandEmpty>{emptyMessage}</CommandEmpty>
                            <CommandGroup>
                                {options.map((option) => (
                                    <CommandItem
                                        key={option.value}
                                        value={option.value.toString()}
                                        onSelect={handleSelect}
                                        className="flex items-center"
                                    >
                                        <Check className={cn('mr-2 h-4 w-4 shrink-0', value === option.value ? 'opacity-100' : 'opacity-0')} />
                                        <span title={option.label}>
                                            {option.label}
                                        </span>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>

            {error && (
                <Alert variant="destructive" className="mt-2 py-2 text-sm">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}
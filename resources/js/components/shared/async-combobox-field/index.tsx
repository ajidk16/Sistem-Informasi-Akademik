'use client';

import { AlertCircle, Check, ChevronDown, Loader2 } from 'lucide-react';
import * as React from 'react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useAsyncSearch } from '@/hooks/useAsyncSearch';
import { cn } from '@/lib/utils';

export type ComboboxOption = {
    value: string;
    label: string;
};

interface AsyncComboboxFieldProps {
    label?: string;
    name?: string;
    value?: string;
    onValueChange: (value: string) => void;
    endpoint: string;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    className?: string;
    popoverClassName?: string;
    error?: string;
    initialOptions?: ComboboxOption[];
    disabled?: boolean;
}

export function AsyncComboboxField({
    label,
    name,
    value,
    onValueChange,
    endpoint,
    placeholder = 'Select an option...',
    searchPlaceholder = 'Search...',
    emptyMessage = 'No option found.',
    className,
    popoverClassName,
    error,
    initialOptions = [],
    disabled = false,
}: AsyncComboboxFieldProps) {
    const [open, setOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');

    const { options, loading, hasMore, search, loadMore } = useAsyncSearch({
        endpoint,
        initialOptions,
    });

    const selectedOption = options.find((option) => option.value === value);

    // Use ref to avoid dependency loop
    const searchRef = React.useRef(search);
    searchRef.current = search;

    React.useEffect(() => {
        searchRef.current(searchQuery);
    }, [searchQuery]);

    const handleScroll = React.useCallback(
        (e: React.UIEvent<HTMLDivElement>) => {
            const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
            const threshold = 10; // Load more when 10px from bottom

            if (scrollHeight - scrollTop <= clientHeight + threshold && hasMore && !loading) {
                loadMore();
            }
        },
        [hasMore, loading, loadMore],
    );

    const handleSelect = React.useCallback(
        (selectedValue: string) => {
            const option = options.find((opt) => opt.label === selectedValue);
            if (option) {
                onValueChange(option.value === value ? '' : option.value);
                setOpen(false);
            }
        },
        [options, value, onValueChange],
    );

    const handleOpenChange = React.useCallback((newOpen: boolean) => {
        setOpen(newOpen);
        if (!newOpen) {
            setSearchQuery('');
        }
    }, []);

    return (
        <div className={cn('flex w-full flex-col', className)}>
            {label && (
                <Label htmlFor={name} className="mb-2 capitalize">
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
                        size='default'
                        className={cn(
                            'w-full justify-between truncate',
                            error && 'border-destructive text-destructive focus:ring-destructive',
                            !selectedOption?.label && 'text-muted-foreground',
                        )}
                    >
                        {selectedOption?.label || placeholder}
                        <ChevronDown size={16} />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className={cn('p-0', popoverClassName)} style={{ width: 'var(--radix-popover-trigger-width)' }} align="start">
                    <Command shouldFilter={false}>
                        <CommandInput placeholder={searchPlaceholder} value={searchQuery} onValueChange={setSearchQuery} />
                        <CommandList onScroll={handleScroll} className="max-h-60">
                            <CommandEmpty>
                                {loading && options.length === 0 ? (
                                    <div className="flex items-center justify-center py-4">
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        <span>Searching...</span>
                                    </div>
                                ) : (
                                    emptyMessage
                                )}
                            </CommandEmpty>
                            <CommandGroup>
                                {options.map((option) => (
                                    <CommandItem key={option.value} value={option.label} onSelect={handleSelect}>
                                        <Check className={cn('mr-2 h-4 w-4', value === option.value ? 'opacity-100' : 'opacity-0')} />
                                        {option.label}
                                    </CommandItem>
                                ))}
                                {loading && options.length > 0 && (
                                    <div className="flex items-center justify-center py-2">
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        <span className="text-sm text-muted-foreground">Loading more...</span>
                                    </div>
                                )}
                                {hasMore && !loading && options.length > 0 && (
                                    <div className="py-2 text-center">
                                        <span className="text-xs text-muted-foreground">Scroll for more options</span>
                                    </div>
                                )}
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

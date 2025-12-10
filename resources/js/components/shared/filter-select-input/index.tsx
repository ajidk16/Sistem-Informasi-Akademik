import { AlertCircle } from 'lucide-react';
import * as React from 'react';

import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export interface SelectOption {
    value: string;
    label: string;
}

interface FilterSelectInputProps {
    label?: string;
    placeholder: string;
    name?: string;
    options: SelectOption[];
    value: string | undefined;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
    orientation?: 'vertical' | 'horizontal';
    className?: string;
}

export const FilterSelectInput = React.forwardRef<HTMLButtonElement, FilterSelectInputProps>(
    ({ label, placeholder, name, options, value, onChange, error, disabled = false, orientation = 'vertical', className }, ref) => {
        const id = React.useId();
        const isHorizontal = orientation === 'horizontal';

        return (
            <div className={cn('flex w-full gap-2', isHorizontal ? 'flex-row items-center' : 'flex-col', className)}>
                {label && (
                    <Label htmlFor={id} className={cn('capitalize', isHorizontal ? 'w-1/3' : 'w-full')}>
                        {label}
                    </Label>
                )}
                <div className="flex w-full flex-col gap-1.5">
                    <Select name={name} value={value} onValueChange={onChange} disabled={disabled}>
                        <SelectTrigger id={id} ref={ref} className={cn({ 'border-destructive capitalize': !!error })}>
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {options.length > 0 ? (
                                    options.map((option) => (
                                        <SelectItem key={option.label} value={option.value} className="capitalize">
                                            {option.label}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <p className="p-2 text-sm text-muted-foreground">Tidak ada opsi tersedia</p>
                                )}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    {error && (
                        <p className="flex items-center gap-1 text-sm text-destructive">
                            <AlertCircle className="h-4 w-4" />
                            {error}
                        </p>
                    )}
                </div>
            </div>
        );
    },
);

FilterSelectInput.displayName = 'FilterSelectInput';

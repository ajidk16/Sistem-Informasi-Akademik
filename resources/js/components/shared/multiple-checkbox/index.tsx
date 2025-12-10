'use client';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

export interface Option {
    id: string;
    label: string;
}

interface MultipleCheckboxProps {
    label: string;
    options: Option[];
    value: string[];
    onValueChange: (selectedIds: string[]) => void;
    className?: string;
    error?: string;
}

export function MultipleCheckbox({ label, options, value, onValueChange, error, className }: MultipleCheckboxProps) {
    const handleCheckedChange = (checked: boolean, optionId: string) => {
        if (checked) {
            onValueChange([...value, optionId]);
        } else {
            onValueChange(value.filter((id) => id !== optionId));
        }
    };

    return (
        <div className={className}>
            <Label className="text-base font-semibold">{label}</Label>
            <div className="mt-2 space-y-2">
                {options.map((option) => (
                    <div key={option.label} className="flex items-center space-x-2">
                        <Checkbox
                            id={option.label}
                            checked={value.includes(option.id)}
                            onCheckedChange={(checked) => {
                                handleCheckedChange(!!checked, option.id);
                            }}
                        />
                        <Label htmlFor={option.label} className="text-sm font-normal">
                            {option.label}
                        </Label>
                    </div>
                ))}
            </div>
            {error && (
                <Alert variant="destructive" className="mt-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}

// components/form/toggle-field.tsx
'use client';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

interface ToggleFieldProps {
    checked?: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    name: string;
    trueLabel?: string;
    falseLabel?: string;
    disabled?: boolean;
    className?: string;
    error?: string;
}

export function ToggleField({
    checked,
    onChange,
    label,
    name,
    trueLabel = 'Ya',
    falseLabel = 'Tidak',
    disabled = false,
    className,
    error,
}: ToggleFieldProps) {
    return (
        <div className={cn('flex flex-col items-start gap-2', className)}>
            {label && (
                <Label htmlFor={`${label}-${name}`} className="cursor-pointer font-medium select-none">
                    {label}
                </Label>
            )}
            <div className="flex items-center space-x-2">
                <Switch id={`${label}-${name}`} name={name} checked={checked} onCheckedChange={onChange} disabled={disabled} aria-label={label || 'toggle'} />

                <Label htmlFor={`${label}-${name}`} className={cn('cursor-pointer font-normal text-black select-none')}>
                    {checked ? trueLabel : falseLabel}
                </Label>
            </div>
            {error && (
                <Alert variant="destructive" className="py-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}

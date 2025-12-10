import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type RadioOption = {
    id: string;
    value: string;
    label: string;
};

interface DynamicRadioGroupProps {
    options: RadioOption[];
    label?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    name?: string;
    className?: string;
    orientation?: 'vertical' | 'horizontal';
}

export function DynamicRadioGroup({
    label,
    options,
    defaultValue,
    onValueChange,
    name,
    className,
    orientation = 'vertical',
}: DynamicRadioGroupProps) {
    const containerClasses = orientation === 'horizontal' ? 'flex items-center gap-6' : 'flex flex-col gap-2';

    return (
        <div className='flex flex-col'>
            <Label>{label}</Label>
            <RadioGroup defaultValue={defaultValue} onValueChange={onValueChange} name={name} className={`${containerClasses} ${className || 'mt-3'}`}>
                {options.map((option) => (
                    <div key={option.id} className="flex items-center gap-3">
                        <RadioGroupItem value={option.value} id={option.id} />
                        <Label htmlFor={option.id}>{option.label}</Label>
                    </div>
                ))}
            </RadioGroup>
        </div>
    );
}

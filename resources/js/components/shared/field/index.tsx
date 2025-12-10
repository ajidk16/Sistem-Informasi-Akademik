import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

interface BaseFieldProps {
    name?: string;
    label?: string;
    maxLength?: number;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
}

interface TextFieldProps extends BaseFieldProps {
    type?: 'text' | 'file' | 'password';
    value: string;
    setValue: (value: string) => void;
}

interface NumberFieldProps extends BaseFieldProps {
    type: 'number';
    min?: number;
    max?: number;
    value: string | number;
    setValue: (value: string | number) => void;
}

type FieldProps = TextFieldProps | NumberFieldProps;

export const Field: React.FC<FieldProps> = ({ name, label, disabled, required, type = 'text', ...rest }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

        if (type === 'number') {
            // Allow empty string for number inputs
            if (inputValue === '') {
                (rest as NumberFieldProps).setValue('');
                return;
            }

            // Only convert to number if it's a valid number
            const numValue = Number(inputValue);
            if (!isNaN(numValue)) {
                (rest as NumberFieldProps).setValue(numValue);
            }
        } else {
            // For text inputs, always pass string
            (rest as TextFieldProps).setValue(inputValue);
        }
    };

    return (
        <div className="flex flex-col gap-0.5">
            {label && (
                <Label htmlFor={String(name)} className="capitalize pb-2">
                    {label} {required && <span className="text-destructive">*</span>}
                </Label>
            )}
            <Input
                id={String(name)}
                type={type}
                value={String(rest.value)}
                disabled={disabled}
                onChange={handleChange}
                {...(() => {
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    const { value, setValue, error, ...restProps } = rest;
                    return restProps;
                })()}
                className={rest.error ? 'border-destructive focus:border-destructive' : ''}
            />
            {rest.error && (
                <Alert variant="destructive" className="py-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{rest.error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
};

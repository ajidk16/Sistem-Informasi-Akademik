import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle } from 'lucide-react';
import * as React from 'react';

interface TextareaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    name: string;
    value: string;
    setValue: (value: string) => void;
    error?: string;
}

const TextareaField: React.FC<TextareaFieldProps> = ({ label, name, value, setValue, placeholder, className, error, ...rest }) => {
    return (
        <div className={`flex flex-col gap-2 ${className || ''}`}>
            <Label className='capitalize' htmlFor={name}>{label}</Label>
            <Textarea id={name} name={name} placeholder={placeholder} value={value} onChange={(e) => setValue(e.target.value)} {...rest} />
            {error && (
                <Alert variant="destructive" className="py-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
};

export default TextareaField;

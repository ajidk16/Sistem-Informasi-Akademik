import { Alert, AlertDescription } from '@/components/ui/alert';
import DatePicker from '@/components/ui/date-picker';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

interface SingleDateProps {
    name?: string;
    label: string;
    value: string;
    setValue: (value: string) => void;
    error?: string;
}

export const SingleDateField: React.FC<SingleDateProps> = ({ label, value, setValue, error }) => (
    <div className="flex flex-col gap-2.5 truncate hover:border-none">
        <Label>{label}</Label>
        <DatePicker date={value || null} setDate={(d) => setValue(d)} label={`Pilih ${label.toLowerCase()}`} />
        {error && (
            <Alert variant="destructive" className="py-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
    </div>
);

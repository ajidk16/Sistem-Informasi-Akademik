import { Alert, AlertDescription } from '@/components/ui/alert';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

interface DateRangeProps {
    name: string;
    label: string;
    value: { from: string; to: string };
    setValue: (name: string, value: { from: string; to: string }) => void;
    error?: string;
}

export const DateRangeField: React.FC<DateRangeProps> = ({ name, label, value, setValue, error }) => (
    <div className="flex flex-col gap-2.5 truncate">
        <Label>{label}</Label>
        <DateRangePicker date={value} setDate={(v) => setValue(name, v)} label={`Pilih ${label.toLowerCase()}`} />
        {error && (
            <Alert variant="destructive" className="py-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
    </div>
);

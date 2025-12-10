import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

interface UploadFieldProps {
    label: string;
    name: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
}

const UploadField = ({ label, name, onChange, error }: UploadFieldProps) => {
    return (
        <div className="flex flex-col space-y-2.5">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} type="file" onChange={onChange} className={error ? 'border-destructive focus:border-destructive' : ''} />
            {error && (
                <Alert variant="destructive" className="py-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
};

export default UploadField;

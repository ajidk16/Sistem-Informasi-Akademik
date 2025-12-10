import { Badge } from '@/components/ui/badge';

export const statusBadge = (status: boolean, activeText: string, inactiveText: string) => (
    <Badge
        variant={status ? 'default' : 'destructive'}
        className={`font-medium ${status ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-100 text-gray-700'}`}
    >
        {status ? activeText : inactiveText}
    </Badge>
);

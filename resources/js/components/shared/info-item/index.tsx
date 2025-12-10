import { cn } from '@/lib/utils';

interface InfoItemProps {
    label?: string;
    value: string | number | (string | number)[];
    className?: string;
    subvalue?: string;
}

export const InfoItem: React.FC<InfoItemProps> = ({ label, value, className = '', subvalue }) => {
    return (
        <div className={className}>
            {label && <h3 className="mb-1 text-sm capitalize text-gray-500">{label}</h3>}
            <div className="flex flex-col gap-1">
                {Array.isArray(value) ? (
                    value.map((val, index) => (
                        <p key={index} className={cn('flex capitalize items-start text-gray-800', label && 'font-semibold')}>
                            {val} <span className="text-[10px] capitalize text-gray-500">{subvalue && `(${subvalue})`}</span>
                        </p>
                    ))
                ) : (
                    <p className={cn('flex items-start capitalize text-gray-800 gap-1', label && 'font-semibold')}>
                        {value} <span className="text-[10px] capitalize text-gray-500">{subvalue && `${subvalue}`}</span>
                    </p>
                )}
            </div>
        </div>
    );
};

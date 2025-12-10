import { Column, Action } from './main';
import React from 'react';

// Utility untuk membuat kolom dengan mudah
export const createColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'>
): Column<T> => ({
    sortable: false,
    align: 'left',
    ...config,
});

// Utility untuk membuat kolom yang bisa di-sort
export const createSortableColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'>
): Column<T> => ({
    ...createColumn(config),
    sortable: true,
});

// Utility untuk membuat kolom dengan format currency
export const createCurrencyColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'>
): Column<T> => ({
    ...createColumn(config),
    align: 'right',
    render: (value: unknown) => {
        const num = Number(value);
        if (isNaN(num)) return '-';
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
        }).format(num);
    },
});

// Utility untuk membuat kolom dengan format number
export const createNumberColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'>
): Column<T> => ({
    ...createColumn(config),
    align: 'right',
    render: (value: unknown) => {
        const num = Number(value);
        if (isNaN(num)) return '-';
        return new Intl.NumberFormat('id-ID').format(num);
    },
});

// Utility untuk membuat kolom dengan format date
export const createDateColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'> & {
        format?: 'short' | 'medium' | 'long' | 'full';
    }
): Column<T> => ({
    ...createColumn(config),
    render: (value: unknown) => {
        if (!value) return '-';
        const date = new Date(String(value));
        if (isNaN(date.getTime())) return '-';
        
        const formatOptions: Record<string, Intl.DateTimeFormatOptions> = {
            short: { year: 'numeric', month: 'short', day: 'numeric' },
            medium: { year: 'numeric', month: 'long', day: 'numeric' },
            long: { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            },
            full: { 
                weekday: 'long',
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }
        };
        
        return date.toLocaleDateString('id-ID', formatOptions[config.format || 'short']);
    },
});

// Utility untuk membuat kolom dengan badge status
export const createStatusColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'> & {
        statusConfig: Record<string, {
            label: string;
            color: 'green' | 'red' | 'blue' | 'yellow' | 'gray';
        }>;
    }
): Column<T> => ({
    ...createColumn(config),
    align: 'center',
    render: (value: unknown) => {
        const status = String(value);
        const statusInfo = config.statusConfig[status];
        
        if (!statusInfo) return status;
        
        const colorClasses: Record<string, string> = {
            green: 'bg-green-100 text-green-800',
            red: 'bg-red-100 text-red-800',
            blue: 'bg-blue-100 text-blue-800',
            yellow: 'bg-yellow-100 text-yellow-800',
            gray: 'bg-gray-100 text-gray-800',
        };
        
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClasses[statusInfo.color]}`}>
                {statusInfo.label}
            </span>
        );
    },
});

// Utility untuk membuat kolom dengan avatar
export const createAvatarColumn = <T extends Record<string, unknown>>(
    config: Partial<Column<T>> & Pick<Column<T>, 'key' | 'label'> & {
        nameKey?: keyof T;
        imageKey?: keyof T;
    }
): Column<T> => ({
    ...createColumn(config),
    render: (value: unknown, item: T) => {
        const name = config.nameKey ? String(item[config.nameKey]) : String(value);
        const imageUrl = config.imageKey ? String(item[config.imageKey]) : undefined;
        
        return (
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                    {imageUrl ? (
                        <img 
                            src={imageUrl} 
                            alt={name}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    ) : (
                        name.charAt(0).toUpperCase()
                    )}
                </div>
                <span className="font-medium">{name}</span>
            </div>
        );
    },
});

// Utility untuk membuat action dengan mudah
export const createAction = <T extends Record<string, unknown>>(
    config: Partial<Action<T>> & Pick<Action<T>, 'label' | 'onClick'>
): Action<T> => ({
    variant: 'default',
    ...config,
});

// Utility untuk membuat action yang conditional
export const createConditionalAction = <T extends Record<string, unknown>>(
    config: Partial<Action<T>> & Pick<Action<T>, 'label' | 'onClick'> & {
        condition: (item: T) => boolean;
    }
): Action<T> => ({
    ...createAction(config),
    show: config.condition,
});

// Utility untuk membuat action yang bisa disabled
export const createDisableableAction = <T extends Record<string, unknown>>(
    config: Partial<Action<T>> & Pick<Action<T>, 'label' | 'onClick'> & {
        disableCondition: (item: T) => boolean;
    }
): Action<T> => ({
    ...createAction(config),
    disabled: config.disableCondition,
});

// Utility untuk membuat quick table config
export const createQuickTable = <T extends Record<string, unknown>>(config: {
    columns: (keyof T)[];
    sortableColumns?: (keyof T)[];
    actions?: Action<T>[];
    columnLabels?: Partial<Record<keyof T, string>>;
    columnRenderers?: Partial<Record<keyof T, (value: unknown, item: T) => React.ReactNode>>;
}) => {
    const columns: Column<T>[] = config.columns.map(key => ({
        key,
        label: config.columnLabels?.[key] || String(key),
        sortable: config.sortableColumns?.includes(key) || false,
        render: config.columnRenderers?.[key],
    }));

    return {
        columns,
        actions: config.actions || [],
    };
};

// Utility untuk membuat pagination data
export const createPaginationData = (
    currentPage: number,
    totalPages: number,
    perPage: number,
    totalItems: number,
    baseUrl: string = ''
) => {
    const from = (currentPage - 1) * perPage + 1;
    const to = Math.min(currentPage * perPage, totalItems);
    
    const links = [];
    
    // Previous link
    links.push({
        url: currentPage > 1 ? `${baseUrl}?page=${currentPage - 1}` : null,
        label: '&laquo; Previous',
        active: false,
    });
    
    // Page links
    for (let i = 1; i <= totalPages; i++) {
        links.push({
            url: `${baseUrl}?page=${i}`,
            label: String(i),
            active: i === currentPage,
        });
    }
    
    // Next link
    links.push({
        url: currentPage < totalPages ? `${baseUrl}?page=${currentPage + 1}` : null,
        label: 'Next &raquo;',
        active: false,
    });
    
    return {
        current_page: currentPage,
        last_page: totalPages,
        per_page: perPage,
        total: totalItems,
        from,
        to,
        links,
    };
};

// Utility untuk membuat filter props
export const createFilterProps = (
    url: string,
    placeholder: string = 'Cari...',
    currentPage: number = 1,
    perPage: number = 10,
    withFilterPage: boolean = true
) => ({
    url,
    placeholder,
    currentPage,
    perPage,
    withFilterPage,
});

// Type helpers untuk better TypeScript support
export type TableColumn<T> = Column<T>;
export type TableAction<T> = Action<T>;
export type QuickTableConfig<T extends Record<string, unknown>> = Parameters<typeof createQuickTable<T>>[0];

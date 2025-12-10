import { Button } from '@/components/ui/button';
import React from 'react';

import { MoreHorizontal } from 'lucide-react';

import PagePagination from '@/components/page-pagination';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Column<T = Record<string, unknown>> {
    key: keyof T;
    label: string;
    render?: (value: unknown, item: T) => React.ReactNode;
    sortable?: boolean;
    width?: string;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

interface Action<T = Record<string, unknown>> {
    label: string;
    icon?: React.ReactNode;
    onClick: (item: T) => void;
    variant?: 'default' | 'destructive';
    show?: (item: T) => boolean;
    disabled?: (item: T) => boolean;
}

interface PaginationData {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface FilterProps {
    url: string;
    placeholder: string;
    currentPage: number;
    perPage: number;
    withFilterPage?: boolean;
}

interface DataTableProps<TData extends Record<string, unknown>> {
    data: {
        data: TData[];
        [key: string]: unknown;
    };
    columns: Column<TData>[];
    actions?: Action<TData>[];
    filterProps?: FilterProps;
    paginationData?: PaginationData;
    className?: string;
    emptyMessage?: string;
    loading?: boolean;
    showIndex?: boolean;
    indexLabel?: string;
    selectable?: boolean;
    onSelectionChange?: (selectedItems: TData[]) => void;
    bulkActions?: {
        label: string;
        icon?: React.ReactNode;
        onClick: (selectedItems: TData[]) => void;
        variant?: 'default' | 'destructive';
    }[];
    headerActions?: React.ReactNode;
    title?: string;
    description?: string;
}

const DataTable = <TData extends Record<string, unknown> & { id?: string | number }>({
    data,
    columns,
    actions = [],
    filterProps,
    paginationData,
    className = 'w-full px-6 py-2',
    emptyMessage = 'Tidak ada data tersedia',
    loading = false,
    showIndex = false,
    indexLabel = 'No',
    selectable = false,
    onSelectionChange,
    bulkActions = [],
    headerActions,
    title,
    description,
}: DataTableProps<TData>) => {
    const [selectedItems, setSelectedItems] = React.useState<TData[]>([]);
    const [sortConfig, setSortConfig] = React.useState<{
        key: keyof TData;
        direction: 'asc' | 'desc';
    } | null>(null);

    const handleSort = (key: keyof TData) => {
        const column = columns.find(col => col.key === key);
        if (!column?.sortable) return;

        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedData = React.useMemo(() => {
        if (!sortConfig) return data.data;
        
        return [...data.data].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            
            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data.data, sortConfig]);

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedItems(sortedData);
            onSelectionChange?.(sortedData);
        } else {
            setSelectedItems([]);
            onSelectionChange?.([]);
        }
    };

    const handleSelectItem = (item: TData, checked: boolean) => {
        let newSelectedItems: TData[];
        if (checked) {
            newSelectedItems = [...selectedItems, item];
        } else {
            newSelectedItems = selectedItems.filter(selected => selected.id !== item.id);
        }
        setSelectedItems(newSelectedItems);
        onSelectionChange?.(newSelectedItems);
    };

    const isAllSelected = selectedItems.length === sortedData.length && sortedData.length > 0;
    const isIndeterminate = selectedItems.length > 0 && selectedItems.length < sortedData.length;
    const renderCellValue = (value: unknown): React.ReactNode => {
        if (value === null || value === undefined) {
            return '-';
        }

        if (typeof value === 'string' || typeof value === 'number' || React.isValidElement(value)) {
            return value;
        }

        return String(value);
    };

    const hasData = sortedData && sortedData.length > 0;
    const visibleActions = actions.filter(action => 
        !action.show || sortedData.some(item => action.show!(item))
    );

    return (
        <div className={className}>
            {/* Header Section */}
            {(title || description || headerActions) && (
                <div className="mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            {title && <h2 className="text-lg font-semibold text-gray-900">{title}</h2>}
                            {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
                        </div>
                        {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
                    </div>
                </div>
            )}

            {/* Bulk Actions */}
            {selectable && selectedItems.length > 0 && bulkActions.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-blue-700">
                            {selectedItems.length} item terpilih
                        </span>
                        <div className="flex items-center gap-2">
                            {bulkActions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant={action.variant === 'destructive' ? 'destructive' : 'outline'}
                                    size="sm"
                                    onClick={() => action.onClick(selectedItems)}
                                    className="h-8"
                                >
                                    {action.icon && <span className="mr-1">{action.icon}</span>}
                                    {action.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Filter Section */}
            {filterProps && (
                <TableFilter
                    withFilterPage={filterProps.withFilterPage}
                    currentPage={filterProps.currentPage}
                    perPage={filterProps.perPage}
                    url={filterProps.url}
                    placeholder={filterProps.placeholder}
                />
            )}

            {/* Loading State */}
            {loading ? (
                <div className="mt-6 flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                    <span className="ml-2 text-gray-600">Memuat data...</span>
                </div>
            ) : (
                <TableCard className="mt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                {/* Checkbox Column */}
                                {selectable && (
                                    <TableHead className="w-12">
                                        <input
                                            type="checkbox"
                                            checked={isAllSelected}
                                            ref={(input) => {
                                                if (input) input.indeterminate = isIndeterminate;
                                            }}
                                            onChange={(e) => handleSelectAll(e.target.checked)}
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                    </TableHead>
                                )}
                                
                                {/* Index Column */}
                                {showIndex && (
                                    <TableHead className="w-16 text-center">{indexLabel}</TableHead>
                                )}
                                
                                {/* Data Columns */}
                                {columns.map((column) => (
                                    <TableHead 
                                        key={String(column.key)}
                                        className={`${column.className || ''} ${
                                            column.align === 'center' ? 'text-center' : 
                                            column.align === 'right' ? 'text-right' : 'text-left'
                                        } ${column.sortable ? 'cursor-pointer hover:bg-gray-50' : ''}`}
                                        style={{ width: column.width }}
                                        onClick={() => column.sortable && handleSort(column.key)}
                                    >
                                        <div className="flex items-center gap-1">
                                            {column.label}
                                            {column.sortable && (
                                                <span className="text-gray-400">
                                                    {sortConfig?.key === column.key ? (
                                                        sortConfig.direction === 'asc' ? '↑' : '↓'
                                                    ) : '↕'}
                                                </span>
                                            )}
                                        </div>
                                    </TableHead>
                                ))}
                                
                                {/* Actions Column */}
                                {visibleActions.length > 0 && (
                                    <TableHead className="text-right w-24">Aksi</TableHead>
                                )}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {hasData ? (
                                sortedData.map((item, index) => (
                                    <TableRow key={item.id ?? index}>
                                        {/* Checkbox Cell */}
                                        {selectable && (
                                            <TableCell>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedItems.some(selected => selected.id === item.id)}
                                                    onChange={(e) => handleSelectItem(item, e.target.checked)}
                                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                            </TableCell>
                                        )}
                                        
                                        {/* Index Cell */}
                                        {showIndex && (
                                            <TableCell className="text-center text-sm text-gray-500">
                                                {index + 1}
                                            </TableCell>
                                        )}
                                        
                                        {/* Data Cells */}
                                        {columns.map((column) => {
                                            const cellValue = item[column.key];
                                            const displayValue = column.render ? column.render(cellValue, item) : cellValue;

                                            return (
                                                <TableCell 
                                                    key={String(column.key)}
                                                    className={`${column.className || ''} ${
                                                        column.align === 'center' ? 'text-center' : 
                                                        column.align === 'right' ? 'text-right' : 'text-left'
                                                    }`}
                                                >
                                                    {renderCellValue(displayValue)}
                                                </TableCell>
                                            );
                                        })}
                                        
                                        {/* Actions Cell */}
                                        {visibleActions.length > 0 && (
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                            <span className="sr-only">Open menu</span>
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        {visibleActions.map((action, actionIndex) => {
                                                            const isVisible = !action.show || action.show(item);
                                                            const isDisabled = action.disabled && action.disabled(item);
                                                            
                                                            if (!isVisible) return null;
                                                            
                                                            return (
                                                                <DropdownMenuItem
                                                                    key={actionIndex}
                                                                    onClick={() => !isDisabled && action.onClick(item)}
                                                                    disabled={isDisabled}
                                                                    className={`cursor-pointer ${
                                                                        action.variant === 'destructive' ? 'text-destructive focus:text-destructive' : ''
                                                                    } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                                >
                                                                    {action.icon && <span className="mr-2">{action.icon}</span>}
                                                                    {action.label}
                                                                </DropdownMenuItem>
                                                            );
                                                        })}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell 
                                        colSpan={
                                            columns.length + 
                                            (selectable ? 1 : 0) + 
                                            (showIndex ? 1 : 0) + 
                                            (visibleActions.length > 0 ? 1 : 0)
                                        } 
                                        className="py-12 text-center text-muted-foreground"
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="text-gray-400 text-4xl">📋</div>
                                            <p className="text-lg font-medium">{emptyMessage}</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
            )}

            {/* Pagination */}
            {paginationData && <PagePagination data={paginationData} />}
        </div>
    );
};

export default DataTable;

// Export types for external use
export type { Column, Action, PaginationData, FilterProps, DataTableProps };

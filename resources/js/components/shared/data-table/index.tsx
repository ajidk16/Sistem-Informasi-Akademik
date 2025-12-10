"use client";

import * as React from "react";
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
    Column,
} from "@tanstack/react-table";
import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    MoreHorizontal,
    Plus,
    RefreshCw,
    Search,
    Settings2,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

// Types for the datatable
export interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    title?: string;
    description?: string;
    searchKey?: string;
    searchPlaceholder?: string;
    showFilters?: boolean;
    showColumnToggle?: boolean;
    showPagination?: boolean;
    showSelection?: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
    onRowClick?: (row: TData) => void;
    onAdd?: () => void;
    onRefresh?: () => void;
    loading?: boolean;
    emptyMessage?: string;
    className?: string;
    tableClassName?: string;
    headerClassName?: string;
    rowClassName?: string;
    cellClassName?: string;
    actions?: React.ReactNode;
    filters?: FilterConfig[];
}

export interface FilterConfig {
    key: string;
    label: string;
    type: "text" | "select" | "multiselect";
    options?: { label: string; value: string }[];
    placeholder?: string;
}

export interface DataTableToolbarProps<TData> {
    table: ReturnType<typeof useReactTable<TData>>;
    title?: string;
    description?: string;
    searchKey?: string;
    searchPlaceholder?: string;
    showColumnToggle?: boolean;
    onAdd?: () => void;
    onRefresh?: () => void;
    loading?: boolean;
    actions?: React.ReactNode;
    filters?: FilterConfig[];
}

// Toolbar component
function DataTableToolbar<TData>({
    table,
    title,
    description,
    searchKey,
    searchPlaceholder = "Search...",
    showColumnToggle = true,
    onAdd,
    onRefresh,
    loading = false,
    actions,
    filters,
}: DataTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;

    return (
        <div className="space-y-4">
            {/* Header Section */}
            {(title || description || onAdd || actions) && (
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        {title && <h2 className="text-2xl font-bold tracking-tight">{title}</h2>}
                        {description && (
                            <p className="text-sm text-muted-foreground">{description}</p>
                        )}
                    </div>
                    <div className="flex items-center space-x-2">
                        {actions}
                        {onRefresh && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onRefresh}
                                disabled={loading}
                                className="h-8"
                            >
                                <RefreshCw
                                    className={cn("mr-2 h-4 w-4", loading && "animate-spin")}
                                />
                                Refresh
                            </Button>
                        )}
                        {onAdd && (
                            <Button onClick={onAdd} size="sm" className="h-8">
                                <Plus className="mr-2 h-4 w-4" />
                                Add New
                            </Button>
                        )}
                    </div>
                </div>
            )}

            {/* Filters and Search Section */}
            <div className="flex items-center justify-between">
                <div className="flex flex-1 items-center space-x-2">
                    {/* Search Input */}
                    {searchKey && (
                        <div className="relative max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder={searchPlaceholder}
                                value={
                                    (table.getColumn(searchKey)?.getFilterValue() as string) ?? ""
                                }
                                onChange={(event) =>
                                    table.getColumn(searchKey)?.setFilterValue(event.target.value)
                                }
                                className="pl-8"
                            />
                        </div>
                    )}

                    {/* Additional Filters */}
                    {filters &&
                        filters.map((filter) => (
                            <div key={filter.key} className="max-w-sm">
                                {filter.type === "select" && (
                                    <Select
                                        value={
                                            (table
                                                .getColumn(filter.key)
                                                ?.getFilterValue() as string) ?? ""
                                        }
                                        onValueChange={(value) =>
                                            table
                                                .getColumn(filter.key)
                                                ?.setFilterValue(value === "all" ? "" : value)
                                        }
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder={filter.placeholder} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All {filter.label}</SelectItem>
                                            {filter.options?.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>
                        ))}

                    {/* Clear Filters */}
                    {isFiltered && (
                        <Button
                            variant="ghost"
                            onClick={() => table.resetColumnFilters()}
                            className="h-8 px-2 lg:px-3"
                        >
                            Reset
                            <X className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </div>

                {/* Column Toggle */}
                {showColumnToggle && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="ml-auto h-8">
                                <Settings2 className="mr-2 h-4 w-4" />
                                View
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[150px]">
                            <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {table
                                .getAllColumns()
                                .filter(
                                    (column: Column<TData, unknown>) =>
                                        typeof column.accessorFn !== "undefined" &&
                                        column.getCanHide()
                                )
                                .map((column: Column<TData, unknown>) => {
                                    return (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) =>
                                                column.toggleVisibility(!!value)
                                            }
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    );
                                })}
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </div>
    );
}

// Pagination component
function DataTablePagination<TData>({ 
    table 
}: { 
    table: ReturnType<typeof useReactTable<TData>> 
}) {
    return (
        <div className="flex items-center justify-between px-2">
            <div className="flex-1 text-sm text-muted-foreground">
                {table.getFilteredSelectedRowModel().rows.length} of{" "}
                {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <div className="flex items-center space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">Rows per page</p>
                    <Select
                        value={`${table.getState().pagination.pageSize}`}
                        onValueChange={(value) => {
                            table.setPageSize(Number(value));
                        }}
                    >
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue placeholder={table.getState().pagination.pageSize} />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {[10, 20, 30, 40, 50].map((pageSize) => (
                                <SelectItem key={pageSize} value={`${pageSize}`}>
                                    {pageSize}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                    Page {table.getState().pagination.pageIndex + 1} of{" "}
                    {table.getPageCount()}
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">Go to first page</span>
                        <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">Go to previous page</span>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">Go to next page</span>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">Go to last page</span>
                        <ChevronsRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

// Main DataTable component
export function DataTable<TData, TValue>({
    columns,
    data,
    title,
    description,
    searchKey,
    searchPlaceholder = "Search...",
    showColumnToggle = true,
    showPagination = true,
    showSelection = false,
    pageSize = 10,
    onRowClick,
    onAdd,
    onRefresh,
    loading = false,
    emptyMessage = "No results found.",
    className,
    tableClassName,
    headerClassName,
    rowClassName,
    cellClassName,
    actions,
    filters,
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});

    // Add selection column if needed
    const finalColumns = React.useMemo(() => {
        if (!showSelection) return columns;

        const selectionColumn: ColumnDef<TData, TValue> = {
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={table.getIsAllPageRowsSelected()}
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        };

        return [selectionColumn, ...columns];
    }, [columns, showSelection]);

    const table = useReactTable({
        data,
        columns: finalColumns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        initialState: {
            pagination: {
                pageSize,
            },
        },
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    });

    return (
        <div className={cn("space-y-4", className)}>
            {/* Toolbar */}
            <DataTableToolbar
                table={table}
                title={title}
                description={description}
                searchKey={searchKey}
                searchPlaceholder={searchPlaceholder}
                showColumnToggle={showColumnToggle}
                onAdd={onAdd}
                onRefresh={onRefresh}
                loading={loading}
                actions={actions}
                filters={filters}
            />

            {/* Table */}
            <div className="rounded-md border">
                <Table className={tableClassName}>
                    <TableHeader className={headerClassName}>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef.header,
                                                      header.getContext()
                                                  )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className={cn(
                                        onRowClick && "cursor-pointer hover:bg-muted/50",
                                        rowClassName
                                    )}
                                    onClick={() => onRowClick?.(row.original)}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className={cellClassName}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={finalColumns.length}
                                    className="h-24 text-center"
                                >
                                    {loading ? (
                                        <div className="flex items-center justify-center space-x-2">
                                            <RefreshCw className="h-4 w-4 animate-spin" />
                                            <span>Loading...</span>
                                        </div>
                                    ) : (
                                        emptyMessage
                                    )}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}
            {showPagination && <DataTablePagination table={table} />}
        </div>
    );
}

// Helper function to create action column
export function createActionColumn<TData>(
    actions: (row: TData) => React.ReactNode
): ColumnDef<TData> {
    return {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {actions(row.original)}
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    };
}

// Helper function to create sortable column
export function createSortableColumn<TData, TValue>(
    key: string,
    header: string,
    cell?: (value: TValue) => React.ReactNode
): ColumnDef<TData, TValue> {
    return {
        accessorKey: key,
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 p-0 hover:bg-transparent"
                >
                    {header}
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: cell ? ({ getValue }) => cell(getValue()) : undefined,
    };
}

export default DataTable;
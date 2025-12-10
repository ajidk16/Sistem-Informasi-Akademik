import * as React from "react";

import { cn } from "@/lib/utils";
import { Input } from "./input";
import { useForm, router } from "@inertiajs/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { useCallback } from "react";
import { Kampus } from "@/types/master-data/kampus";
import { Combobox } from "./combobox";
import { ComboboxField } from '@/components/shared/combobox-field';

const TableCard = ({ children, className } : { children: React.ReactNode, className?: string }) => {
    return(
        <div className={cn("w-full dark:border-gray-900 border rounded-md overflow-x-auto scrollbar-hide dark:bg-gray-950", className)}>
            {children}
        </div>
    )
}

TableCard.displayName = "TableCard";

interface TableFilterProps {
    url: string,
    placeholder: string,
    withFilterPage?: boolean,
    withFilterKampus?: boolean,
    currentPage?: number,
    perPage?: number,
    optionsKampus?: Kampus[],
}

const TableFilter = ({ url, placeholder, withFilterPage = false,withFilterKampus = false ,optionsKampus,currentPage, perPage } : TableFilterProps) => {
    const { data, setData } = useForm({
        search: '',
        page: currentPage,
        kampus_id: (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('kampus_id')) || '',
        perPage: perPage,

    });

    const handlePerPage = useCallback((value: string) => {
        const newPerPage = parseInt(value);
        setData('perPage', newPerPage);

        // Get all existing URL params
        const currentParams = typeof window !== 'undefined' 
            ? Object.fromEntries(new URLSearchParams(window.location.search).entries())
            : {};

        // Merge with new values
        const params = {
            ...currentParams,
            per_page: newPerPage.toString(),
            page: '1',
        };

        // Remove empty values
        Object.keys(params).forEach(key => {
            if (params[key] === '' || params[key] === undefined || params[key] === null) {
                delete params[key];
            }
        });

        router.get(url, params, {
            replace: true,
            preserveState: true,
        });
    }, [setData, url]);

    const handleFilterSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setData('search', value)

        // Get all existing URL params
        const currentParams = typeof window !== 'undefined' 
            ? Object.fromEntries(new URLSearchParams(window.location.search).entries())
            : {};

        // Merge with new values
        const params = {
            ...currentParams,
            per_page: data.perPage?.toString(),
            page: data.page?.toString(),
            search: value,
        };

        // Remove empty values
        Object.keys(params).forEach(key => {
            if (params[key] === '' || params[key] === undefined || params[key] === null) {
                delete params[key];
            }
        });

        router.get(url, params, {preserveState: true, replace: true})

    }, [data.page, data.perPage, setData, url]);

    const handleFilterKampus = useCallback((e: string) => {
        setData('kampus_id', e);
        
        // Get all existing URL params
        const currentParams = typeof window !== 'undefined' 
            ? Object.fromEntries(new URLSearchParams(window.location.search).entries())
            : {};

        // Merge with new values
        const params = {
            ...currentParams,
            per_page: data.perPage?.toString(),
            page: '1',
            kampus_id: e,
            search: data.search,
        };

        // Remove empty values
        Object.keys(params).forEach(key => {
            if (params[key] === '' || params[key] === undefined || params[key] === null) {
                delete params[key];
            }
        });

        router.get(url, params, { preserveState: true, replace: true });
    }, [setData, data.perPage, data.search, url]);
    return(
        <>

            <div className="flex flex-col mt-4">
                {withFilterKampus &&

                    <div className="flex flex-col mb-4 gap-2 w-full lg:w-1/3">

                        <ComboboxField
                            label="Kampus"
                            placeholder="Pilih Kampus"
                            options={optionsKampus?.map((kampus) => ({
                                value: kampus.id.toString(),
                                label: kampus.nama,
                            })) || []}
                            value={data.kampus_id}
                            onChange={(value) => handleFilterKampus(value)}

                            searchPlaceholder="Cari Kampus..."
                            emptyMessage="Kampus tidak ditemukan"
                        />

                    </div>
                }
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {withFilterPage &&
                            <Select onValueChange={handlePerPage}>
                                <SelectTrigger className="w-[110px] focus:ring-0">
                                    <SelectValue placeholder={perPage ? `${perPage} rows` : '10 rows'} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10">10 rows</SelectItem>
                                    <SelectItem value="25">25 rows</SelectItem>
                                    <SelectItem value="50">50 rows</SelectItem>
                                    <SelectItem value="100">100 rows</SelectItem>
                                </SelectContent>
                            </Select>
                        }
                    </div>
                    <div className="flex items-center">
                        <Input className="w-full max-w-2xl" type="text" value={data.search} onChange={handleFilterSearch} name="search" placeholder={placeholder}/>
                    </div>
                </div>

            </div>

        </>
    )
}


TableFilter.displayName = "TableFilter";

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
    icon?: React.ReactNode;
    title?: string;
    subtitle?: string;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, ...props }, ref) => (
    <table
        ref={ref}
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
    />
));
Table.displayName = "Table";

const TableHeader = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <thead ref={ref} className={cn("[&_tr]:border-b bg-gray-100 dark:border-gray-900 dark:bg-gray-950", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <tbody
        ref={ref}
        className={cn("[&_tr:last-child]:border-0", className)}
        {...props}
    />
));
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <tfoot
        ref={ref}
        className={cn(
            "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
            className
        )}
        {...props}
    />
));
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<
    HTMLTableRowElement,
    React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
    <tr
        ref={ref}
        className={cn(
            "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted divide-x",
            className
        )}
        {...props}
    />
));
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<
    HTMLTableCellElement,
    React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            "p-3 whitespace-nowrap text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] text-gray-700 dark:text-gray-400",
            className
        )}
        {...props}
    />
));
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
    HTMLTableCellElement,
    React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <td
        ref={ref}
        className={cn(
            "p-2 text-gray-700 dark:text-gray-400 whitespace-nowrap align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
            className
        )}
        {...props}
    />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
    HTMLTableCaptionElement,
    React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
    <caption
        ref={ref}
        className={cn("mt-4 text-sm text-muted-foreground", className)}
        {...props}
    />
));
TableCaption.displayName = "TableCaption";

const TableEmpty = ({colSpan, message} : {colSpan: number, message: string}) => {
    return (
        <TableRow>
            <TableCell colSpan={colSpan} align="center">{message}</TableCell>
        </TableRow>
    )
}
TableEmpty.displayName = "TableEmpty";

export {
    TableCard,
    TableFilter,
    TableEmpty,
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
};

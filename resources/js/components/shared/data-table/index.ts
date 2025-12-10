// Main component
export { default } from './main';
export { default as DataTable } from './main';

// Types
export type { Column, Action, PaginationData, FilterProps, DataTableProps } from './main';

// Utilities
export {
    createColumn,
    createSortableColumn,
    createCurrencyColumn,
    createNumberColumn,
    createDateColumn,
    createStatusColumn,
    createAvatarColumn,
    createAction,
    createConditionalAction,
    createDisableableAction,
    createQuickTable,
    createPaginationData,
    createFilterProps,
    type TableColumn,
    type TableAction,
    type QuickTableConfig,
} from './utils';

// Examples
export { default as DynamicDataTableExamples } from './dynamic-example';

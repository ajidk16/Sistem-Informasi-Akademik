# DataTable Component

Komponen DataTable yang dibuat dengan TypeScript untuk menampilkan data dalam format tabel dengan fitur-fitur lengkap dan mudah digunakan.

## ✨ Fitur Utama

- 🔒 **Type Safety** - Full TypeScript support dengan generics
- 🎨 **Custom Rendering** - Render custom untuk setiap kolom
- ⚡ **Actions** - Dropdown menu untuk aksi pada setiap baris
- 🔍 **Filtering** - Fitur pencarian dan filter
- 📖 **Pagination** - Pagination dengan navigasi halaman
- 📱 **Responsive** - Tampilan yang responsive
- ✅ **Selection** - Multi-select dengan bulk actions
- 🔄 **Sorting** - Sortir kolom dengan indikator visual
- 🎯 **Loading State** - Loading indicator
- 📊 **Empty State** - Pesan custom untuk tabel kosong
- 🎪 **Conditional Actions** - Actions yang dapat disembunyikan/disabled
- 🏷️ **Status Badges** - Built-in status badges
- 👤 **Avatar Columns** - Kolom dengan avatar dan nama
- 💰 **Currency Formatting** - Format mata uang otomatis
- 📅 **Date Formatting** - Format tanggal yang fleksibel

## 🚀 Quick Start

### Basic Usage
```tsx
import { DataTable } from '@/components/shared/data-table';

interface User {
    id: number;
    name: string;
    email: string;
    [key: string]: unknown;
}

const MyComponent = () => {
    const data = {
        data: [
            { id: 1, name: 'John Doe', email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ]
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Nama' },
        { key: 'email', label: 'Email' }
    ];

    return <DataTable<User> data={data} columns={columns} />;
};
```

### With Utilities (Recommended)
```tsx
import { DataTable, createColumn, createStatusColumn, createAction } from '@/components/shared/data-table';

const columns = [
    createColumn({ key: 'name', label: 'Nama' }),
    createStatusColumn({
        key: 'status',
        label: 'Status',
        statusConfig: {
            active: { label: 'Aktif', color: 'green' },
            inactive: { label: 'Tidak Aktif', color: 'red' }
        }
    })
];

const actions = [
    createAction({
        label: 'Edit',
        icon: <Edit className="h-4 w-4" />,
        onClick: (item) => console.log('Edit', item)
    })
];
```

## 🎯 Advanced Features

### 1. Selection & Bulk Actions
```tsx
<DataTable
    data={data}
    columns={columns}
    selectable={true}
    onSelectionChange={(selected) => console.log(selected)}
    bulkActions={[
        {
            label: 'Delete Selected',
            icon: <Trash2 className="h-4 w-4" />,
            onClick: (items) => console.log('Delete', items),
            variant: 'destructive'
        }
    ]}
/>
```

### 2. Conditional Actions
```tsx
import { createConditionalAction } from '@/components/shared/data-table';

const actions = [
    createConditionalAction({
        label: 'Edit',
        icon: <Edit className="h-4 w-4" />,
        onClick: (item) => console.log('Edit', item),
        condition: (item) => item.status === 'active' // Hanya tampil jika status aktif
    })
];
```

### 3. Loading State
```tsx
const [loading, setLoading] = useState(false);

<DataTable
    data={data}
    columns={columns}
    loading={loading}
/>
```

### 4. Custom Header
```tsx
<DataTable
    data={data}
    columns={columns}
    title="User Management"
    description="Manage users and their permissions"
    headerActions={
        <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add User
        </Button>
    }
/>
```

## 🛠️ Utility Functions

### Column Utilities

| Function | Description | Example |
|----------|-------------|---------|
| `createColumn` | Kolom basic | `createColumn({ key: 'name', label: 'Nama' })` |
| `createSortableColumn` | Kolom yang bisa disortir | `createSortableColumn({ key: 'name', label: 'Nama' })` |
| `createCurrencyColumn` | Format mata uang | `createCurrencyColumn({ key: 'price', label: 'Harga' })` |
| `createDateColumn` | Format tanggal | `createDateColumn({ key: 'created_at', label: 'Dibuat' })` |
| `createStatusColumn` | Status dengan badge | `createStatusColumn({ key: 'status', label: 'Status', statusConfig: {...} })` |
| `createAvatarColumn` | Avatar + nama | `createAvatarColumn({ key: 'name', label: 'User' })` |

### Action Utilities

| Function | Description | Example |
|----------|-------------|---------|
| `createAction` | Action basic | `createAction({ label: 'Edit', onClick: (item) => {} })` |
| `createConditionalAction` | Action dengan kondisi | `createConditionalAction({ ..., condition: (item) => boolean })` |
| `createDisableableAction` | Action yang bisa disabled | `createDisableableAction({ ..., disableCondition: (item) => boolean })` |

### Helper Utilities

| Function | Description | Example |
|----------|-------------|---------|
| `createQuickTable` | Setup tabel cepat | `createQuickTable({ columns: ['name', 'email'], actions: [...] })` |
| `createPaginationData` | Data pagination | `createPaginationData(1, 10, 10, 100)` |
| `createFilterProps` | Props filter | `createFilterProps('/api/users', 'Search...')` |

## 📝 Props Reference

### DataTableProps<T>

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `{ data: T[]; [key: string]: unknown }` | - | Data yang akan ditampilkan |
| `columns` | `Column<T>[]` | - | Definisi kolom |
| `actions` | `Action<T>[]` | `[]` | Actions untuk setiap baris |
| `loading` | `boolean` | `false` | Loading state |
| `selectable` | `boolean` | `false` | Enable selection |
| `showIndex` | `boolean` | `false` | Tampilkan nomor urut |
| `title` | `string` | - | Judul tabel |
| `description` | `string` | - | Deskripsi tabel |
| `headerActions` | `React.ReactNode` | - | Actions di header |
| `bulkActions` | `BulkAction[]` | `[]` | Actions untuk item terpilih |
| `filterProps` | `FilterProps` | - | Props untuk filter |
| `paginationData` | `PaginationData` | - | Data pagination |
| `emptyMessage` | `string` | 'Tidak ada data tersedia' | Pesan tabel kosong |
| `className` | `string` | 'w-full px-6 py-2' | CSS classes |

### Column<T>

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `key` | `keyof T` | - | Key dari data |
| `label` | `string` | - | Label header |
| `render` | `(value: unknown, item: T) => React.ReactNode` | - | Custom render function |
| `sortable` | `boolean` | `false` | Enable sorting |
| `width` | `string` | - | Width kolom |
| `align` | `'left' \| 'center' \| 'right'` | `'left'` | Text alignment |
| `className` | `string` | - | CSS classes |

### Action<T>

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label action |
| `icon` | `React.ReactNode` | - | Icon action |
| `onClick` | `(item: T) => void` | - | Handler click |
| `variant` | `'default' \| 'destructive'` | `'default'` | Variant style |
| `show` | `(item: T) => boolean` | - | Kondisi tampil |
| `disabled` | `(item: T) => boolean` | - | Kondisi disabled |

## 🎨 Styling

Komponen menggunakan Tailwind CSS. Pastikan classes berikut tersedia:

```css
/* Status badges */
.bg-green-100 { background-color: #dcfce7; }
.text-green-800 { color: #166534; }
.bg-red-100 { background-color: #fee2e2; }
.text-red-800 { color: #991b1b; }

/* Loading spinner */
.animate-spin { animation: spin 1s linear infinite; }

/* Responsive classes */
.w-full { width: 100%; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
```

## 🔄 Migration dari Versi Lama

### Dari basic DataTable:
```tsx
// Sebelum
<DataTable data={data} columns={columns} actions={actions} />

// Sesudah (sama, backward compatible)
<DataTable data={data} columns={columns} actions={actions} />
```

### Menggunakan utilities:
```tsx
// Sebelum
const columns = [
    { key: 'name', label: 'Nama' },
    { key: 'price', label: 'Harga', render: (value) => formatCurrency(value) }
];

// Sesudah
const columns = [
    createColumn({ key: 'name', label: 'Nama' }),
    createCurrencyColumn({ key: 'price', label: 'Harga' })
];
```

## 🔧 Customization

### Custom Column Renderer
```tsx
createColumn({
    key: 'custom',
    label: 'Custom',
    render: (value, item) => (
        <div className="flex items-center gap-2">
            <img src={item.avatar} className="w-6 h-6 rounded-full" />
            <span>{value}</span>
        </div>
    )
})
```

### Custom Action
```tsx
createAction({
    label: 'Custom Action',
    icon: <CustomIcon className="h-4 w-4" />,
    onClick: (item) => {
        // Custom logic
        console.log('Custom action for', item);
    }
})
```

## 📋 Examples

Lihat file berikut untuk contoh lengkap:
- `example.tsx` - Contoh basic
- `dynamic-example.tsx` - Contoh advanced dengan semua fitur

## 🤝 Contributing

1. Tambahkan fitur baru dengan utility functions
2. Pastikan type safety dengan TypeScript
3. Test dengan berbagai skenario
4. Update dokumentasi dan contoh

## Features

- ✅ **Sortable columns** - Kolom dapat diurutkan
- ✅ **Search & Filter** - Pencarian dan filter data
- ✅ **Pagination** - Navigasi halaman
- ✅ **Column visibility toggle** - Tampilkan/sembunyikan kolom
- ✅ **Row selection** - Pilih baris data
- ✅ **Responsive design** - Responsif di semua device
- ✅ **Loading states** - Status loading
- ✅ **Empty states** - Status kosong
- ✅ **Custom actions** - Aksi kustom per baris
- ✅ **TypeScript support** - Dukungan TypeScript penuh

## Installation

Komponen ini sudah menggunakan dependencies yang tersedia:
- `@tanstack/react-table`
- `lucide-react`
- ShadCN UI components

## Basic Usage

```tsx
import { DataTable, createSortableColumn, createActionColumn } from "@/components/shared/datatable";
import { ColumnDef } from "@tanstack/react-table";

// Define your data type
interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

// Define columns
const columns: ColumnDef<User>[] = [
    createSortableColumn("name", "Name"),
    createSortableColumn("email", "Email"),
    {
        accessorKey: "role",
        header: "Role",
    },
    createActionColumn<User>((user) => (
        <>
            <DropdownMenuItem onClick={() => editUser(user.id)}>
                Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => deleteUser(user.id)}>
                Delete
            </DropdownMenuItem>
        </>
    )),
];

// Use the component
export function UsersTable() {
    const users: User[] = []; // Your data here

    return (
        <DataTable
            columns={columns}
            data={users}
            title="Users"
            searchKey="name"
            searchPlaceholder="Search users..."
        />
    );
}
```

## Advanced Usage

### With Filters

```tsx
const filters = [
    {
        key: "role",
        label: "Role",
        type: "select" as const,
        placeholder: "Filter by role",
        options: [
            { label: "Admin", value: "admin" },
            { label: "User", value: "user" },
        ],
    },
];

<DataTable
    columns={columns}
    data={data}
    filters={filters}
    // ... other props
/>
```

### With Selection

```tsx
<DataTable
    columns={columns}
    data={data}
    showSelection={true}
    // ... other props
/>
```

### With Custom Actions

```tsx
<DataTable
    columns={columns}
    data={data}
    onAdd={() => router.visit('/users/create')}
    onRefresh={() => router.reload()}
    actions={
        <Button variant="outline" size="sm">
            Export CSV
        </Button>
    }
    // ... other props
/>
```

### With Row Click Handler

```tsx
<DataTable
    columns={columns}
    data={data}
    onRowClick={(user) => router.visit(`/users/${user.id}`)}
    // ... other props
/>
```

## Props API

### DataTableProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `ColumnDef<TData, TValue>[]` | - | Definisi kolom tabel |
| `data` | `TData[]` | - | Data yang akan ditampilkan |
| `title` | `string` | - | Judul tabel |
| `description` | `string` | - | Deskripsi tabel |
| `searchKey` | `string` | - | Key untuk kolom pencarian |
| `searchPlaceholder` | `string` | `"Search..."` | Placeholder untuk input pencarian |
| `showColumnToggle` | `boolean` | `true` | Tampilkan toggle visibility kolom |
| `showPagination` | `boolean` | `true` | Tampilkan pagination |
| `showSelection` | `boolean` | `false` | Tampilkan checkbox selection |
| `pageSize` | `number` | `10` | Jumlah item per halaman |
| `onRowClick` | `(row: TData) => void` | - | Handler ketika baris diklik |
| `onAdd` | `() => void` | - | Handler untuk tombol "Add New" |
| `onRefresh` | `() => void` | - | Handler untuk tombol "Refresh" |
| `loading` | `boolean` | `false` | Status loading |
| `emptyMessage` | `string` | `"No results found."` | Pesan ketika data kosong |
| `className` | `string` | - | CSS class untuk container |
| `tableClassName` | `string` | - | CSS class untuk tabel |
| `headerClassName` | `string` | - | CSS class untuk header |
| `rowClassName` | `string` | - | CSS class untuk baris |
| `cellClassName` | `string` | - | CSS class untuk sel |
| `actions` | `React.ReactNode` | - | Komponen aksi tambahan di toolbar |
| `filters` | `FilterConfig[]` | - | Konfigurasi filter |

### FilterConfig

| Prop | Type | Description |
|------|------|-------------|
| `key` | `string` | Key kolom untuk filter |
| `label` | `string` | Label filter |
| `type` | `"text" \| "select" \| "multiselect"` | Tipe filter |
| `options` | `{ label: string; value: string }[]` | Opsi untuk select filter |
| `placeholder` | `string` | Placeholder untuk filter |

## Helper Functions

### createSortableColumn

Membuat kolom yang dapat diurutkan dengan mudah:

```tsx
createSortableColumn<TData, TValue>(
    key: string,
    header: string,
    cell?: (value: TValue) => React.ReactNode
)
```

**Example:**
```tsx
createSortableColumn("name", "Name"),
createSortableColumn("createdAt", "Created", (value) => 
    new Date(value as string).toLocaleDateString()
),
```

### createActionColumn

Membuat kolom aksi dengan dropdown menu:

```tsx
createActionColumn<TData>(
    actions: (row: TData) => React.ReactNode
)
```

**Example:**
```tsx
createActionColumn<User>((user) => (
    <>
        <DropdownMenuItem onClick={() => edit(user.id)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => delete(user.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
        </DropdownMenuItem>
    </>
))
```

## Styling

Komponen ini menggunakan Tailwind CSS dan ShadCN UI. Anda dapat mengkustomisasi styling dengan:

1. **CSS Classes**: Gunakan props `className`, `tableClassName`, dll.
2. **ShadCN Theming**: Sesuaikan tema di `tailwind.config.js`
3. **Custom Variants**: Extend komponen UI yang ada

## Integration dengan Laravel/Inertia

```tsx
import { router } from "@inertiajs/react";

// Dalam komponen Inertia
export default function UsersIndex({ users, filters }) {
    return (
        <Layout>
            <DataTable
                columns={columns}
                data={users.data}
                title="Users Management"
                onAdd={() => router.visit('/users/create')}
                onRefresh={() => router.reload({ only: ['users'] })}
                onRowClick={(user) => router.visit(`/users/${user.id}`)}
                // Implementasi server-side filtering/searching
                searchKey="name"
            />
        </Layout>
    );
}
```

## Tips & Best Practices

1. **Performance**: Untuk data besar, implementasikan server-side pagination
2. **Loading States**: Selalu berikan feedback loading kepada user
3. **Error Handling**: Tambahkan error states untuk UX yang lebih baik
4. **Accessibility**: Pastikan komponen dapat diakses dengan keyboard
5. **Mobile**: Test responsivitas di berbagai ukuran layar

## Examples

Lihat file `example.tsx` untuk contoh penggunaan lengkap.

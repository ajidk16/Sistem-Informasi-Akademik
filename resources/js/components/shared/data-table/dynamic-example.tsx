import { Button } from '@/components/ui/button';
import { Download, Edit, Eye, Mail, Plus, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';
import DataTable from './main';
import {
    createAction,
    createAvatarColumn,
    createColumn,
    createConditionalAction,
    createCurrencyColumn,
    createDateColumn,
    createFilterProps,
    createPaginationData,
    createQuickTable,
    createSortableColumn,
    createStatusColumn,
} from './utils';

// Advanced example interfaces
interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role: 'admin' | 'user' | 'moderator';
    status: 'active' | 'inactive' | 'pending';
    salary: number;
    created_at: string;
    last_login?: string;
    [key: string]: unknown;
}

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: 'available' | 'out_of_stock' | 'discontinued';
    created_at: string;
    [key: string]: unknown;
}

// Example 1: Advanced User Management with Selection
const AdvancedUserTable = () => {
    // const [setSelectedUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    const userData = {
        data: [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                avatar: 'https://via.placeholder.com/40',
                role: 'admin' as const,
                status: 'active' as const,
                salary: 15000000,
                created_at: '2024-01-15',
                last_login: '2024-07-18T10:30:00Z',
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                role: 'user' as const,
                status: 'inactive' as const,
                salary: 8000000,
                created_at: '2024-01-20',
                last_login: '2024-07-17T14:15:00Z',
            },
            {
                id: 3,
                name: 'Bob Johnson',
                email: 'bob@example.com',
                role: 'moderator' as const,
                status: 'pending' as const,
                salary: 12000000,
                created_at: '2024-01-25',
            },
        ],
        total: 3,
    };

    const columns = [
        createAvatarColumn<User>({
            key: 'name',
            label: 'Pengguna',
            nameKey: 'name',
            imageKey: 'avatar',
        }),
        createSortableColumn<User>({
            key: 'email',
            label: 'Email',
            width: '200px',
        }),
        createStatusColumn<User>({
            key: 'role',
            label: 'Role',
            statusConfig: {
                admin: { label: 'Administrator', color: 'blue' },
                user: { label: 'User', color: 'green' },
                moderator: { label: 'Moderator', color: 'yellow' },
            },
        }),
        createStatusColumn<User>({
            key: 'status',
            label: 'Status',
            statusConfig: {
                active: { label: 'Aktif', color: 'green' },
                inactive: { label: 'Tidak Aktif', color: 'red' },
                pending: { label: 'Menunggu', color: 'yellow' },
            },
        }),
        createCurrencyColumn<User>({
            key: 'salary',
            label: 'Gaji',
            sortable: true,
        }),
        createDateColumn<User>({
            key: 'last_login',
            label: 'Login Terakhir',
            format: 'medium',
            render: (value: unknown) => {
                if (!value) return <span className="text-gray-400">Belum pernah</span>;
                const date = new Date(String(value));
                return date.toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                });
            },
        }),
    ];

    const actions = [
        createAction<User>({
            label: 'Lihat Profile',
            icon: <Eye className="h-4 w-4" />,
            onClick: (user) => {
                alert(`Melihat profile ${user.name}`);
            },
        }),
        createConditionalAction<User>({
            label: 'Edit',
            icon: <Edit className="h-4 w-4" />,
            onClick: (user) => {
                alert(`Edit user ${user.name}`);
            },
            condition: (user) => user.status !== 'pending',
        }),
        createAction<User>({
            label: 'Kirim Email',
            icon: <Mail className="h-4 w-4" />,
            onClick: (user) => {
                alert(`Mengirim email ke ${user.email}`);
            },
        }),
        createConditionalAction<User>({
            label: 'Hapus',
            icon: <Trash2 className="h-4 w-4" />,
            onClick: (user) => {
                if (confirm(`Hapus user ${user.name}?`)) {
                    alert(`User ${user.name} dihapus`);
                }
            },
            variant: 'destructive',
            condition: (user) => user.role !== 'admin',
        }),
    ];

    const bulkActions = [
        {
            label: 'Aktifkan Semua',
            icon: <Eye className="h-4 w-4" />,
            onClick: (users: User[]) => {
                alert(`Mengaktifkan ${users.length} pengguna`);
            },
        },
        {
            label: 'Export Data',
            icon: <Download className="h-4 w-4" />,
            onClick: (users: User[]) => {
                alert(`Mengexport ${users.length} pengguna`);
            },
        },
        {
            label: 'Hapus Semua',
            icon: <Trash2 className="h-4 w-4" />,
            onClick: (users: User[]) => {
                if (confirm(`Hapus ${users.length} pengguna?`)) {
                    alert(`${users.length} pengguna dihapus`);
                }
            },
            variant: 'destructive' as const,
        },
    ];

    const headerActions = (
        <div className="flex gap-2">
            <Button variant="outline" size="sm">
                <Upload className="mr-2 h-4 w-4" />
                Import
            </Button>
            <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Tambah User
            </Button>
        </div>
    );

    const handleRefresh = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Advanced User Management</h2>
                <Button onClick={handleRefresh} variant="outline" size="sm">
                    Refresh
                </Button>
            </div>

            <DataTable<User>
                title="Manajemen Pengguna"
                description="Kelola pengguna dan hak akses sistem"
                data={userData}
                columns={columns}
                actions={actions}
                loading={loading}
                selectable={true}
                // onSelectionChange={setSelectedUsers}
                bulkActions={bulkActions}
                headerActions={headerActions}
                showIndex={true}
                filterProps={createFilterProps('/api/users', 'Cari pengguna...')}
                paginationData={createPaginationData(1, 5, 10, 50, '/api/users')}
                emptyMessage="Tidak ada pengguna yang ditemukan"
            />
        </div>
    );
};

// Example 2: Product Table with Quick Setup
const ProductTable = () => {
    const productData = {
        data: [
            {
                id: 1,
                name: 'Laptop Gaming',
                category: 'Electronics',
                price: 15000000,
                stock: 5,
                status: 'available' as const,
                created_at: '2024-01-15',
            },
            {
                id: 2,
                name: 'Smartphone',
                category: 'Electronics',
                price: 8000000,
                stock: 0,
                status: 'out_of_stock' as const,
                created_at: '2024-01-20',
            },
            {
                id: 3,
                name: 'Keyboard Mechanical',
                category: 'Accessories',
                price: 1500000,
                stock: 15,
                status: 'available' as const,
                created_at: '2024-01-25',
            },
        ],
        total: 3,
    };

    // Using quick table utility
    const { columns, actions } = createQuickTable<Product>({
        columns: ['name', 'category', 'price', 'stock', 'status'],
        sortableColumns: ['name', 'price', 'stock'],
        columnLabels: {
            name: 'Nama Produk',
            category: 'Kategori',
            price: 'Harga',
            stock: 'Stok',
            status: 'Status',
        },
        columnRenderers: {
            price: (value: unknown) => {
                const price = Number(value);
                return new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                }).format(price);
            },
            stock: (value: unknown) => {
                const stock = Number(value);
                return <span className={`font-mono ${stock === 0 ? 'text-red-600' : 'text-green-600'}`}>{stock}</span>;
            },
            status: (value: unknown) => {
                const statusConfig = {
                    available: { label: 'Tersedia', color: 'green' },
                    out_of_stock: { label: 'Stok Habis', color: 'red' },
                    discontinued: { label: 'Dihentikan', color: 'gray' },
                };
                const status = String(value);
                const config = statusConfig[status as keyof typeof statusConfig];

                if (!config) return status;

                const colorClasses = {
                    green: 'bg-green-100 text-green-800',
                    red: 'bg-red-100 text-red-800',
                    gray: 'bg-gray-100 text-gray-800',
                };

                return (
                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${colorClasses[config.color as keyof typeof colorClasses]}`}>
                        {config.label}
                    </span>
                );
            },
        },
        actions: [
            {
                label: 'Edit',
                icon: <Edit className="h-4 w-4" />,
                onClick: (product) => alert(`Edit ${product.name}`),
            },
            {
                label: 'Hapus',
                icon: <Trash2 className="h-4 w-4" />,
                onClick: (product) => {
                    if (confirm(`Hapus ${product.name}?`)) {
                        alert(`${product.name} dihapus`);
                    }
                },
                variant: 'destructive',
            },
        ],
    });

    return (
        <div className="p-6">
            <DataTable<Product>
                title="Manajemen Produk"
                description="Kelola produk dan inventori"
                data={productData}
                columns={columns}
                actions={actions}
                headerActions={
                    <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Produk
                    </Button>
                }
                emptyMessage="Tidak ada produk yang ditemukan"
            />
        </div>
    );
};

// Example 3: Minimal Table
const MinimalTable = () => {
    const simpleData = {
        data: [
            { id: 1, name: 'Item 1', value: 100 },
            { id: 2, name: 'Item 2', value: 200 },
            { id: 3, name: 'Item 3', value: 300 },
        ],
    };

    const columns = [createColumn({ key: 'name', label: 'Nama' }), createColumn({ key: 'value', label: 'Nilai', align: 'right' })];

    return (
        <div className="p-6">
            <DataTable data={simpleData} columns={columns} className="max-w-md" />
        </div>
    );
};

// Main component
const DynamicDataTableExamples = () => {
    return (
        <div className="space-y-12">
            <div className="py-8 text-center">
                <h1 className="mb-2 text-3xl font-bold text-gray-900">Dynamic DataTable Examples</h1>
                <p className="text-gray-600">Contoh penggunaan DataTable yang dinamis dan mudah digunakan</p>
            </div>

            <AdvancedUserTable />
            <ProductTable />
            <MinimalTable />
        </div>
    );
};

export default DynamicDataTableExamples;

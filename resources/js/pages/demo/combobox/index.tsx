import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface IndexProps extends PageProps {
    filters: {
        kampus?: string;
        prodi?: string;
        search?: string;
    };
    setup_kampus: Array<{
        id: number;
        nama: string;
        kode: string;
    }>;
    setup_prodi: Array<{
        id: number;
        nama_prodi: string;
        kode_prodi: string;
    }>;
}

const Index = () => {
    const { filters: serverFilters, setup_kampus, setup_prodi } = usePage<IndexProps>().props;

    // Initialize filters from server (query params)
    const [filters, setFilters] = useState({
        kampus: serverFilters.kampus || '',
        prodi: serverFilters.prodi || '',
        search: serverFilters.search || '',
    });

    const [submittedFilters, setSubmittedFilters] = useState(filters);

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [filterName]: value,
        }));
    };

    const handleSubmit = () => {
        setSubmittedFilters(filters);

        // Remove empty values
        const cleanFilters = Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));

        router.get(route('demo.combobox'), cleanFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleReset = () => {
        const resetFilters = {
            kampus: '',
            prodi: '',
            search: '',
        };
        setFilters(resetFilters);
        setSubmittedFilters(resetFilters);

        router.get(
            route('demo.combobox'),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    return (
        <div className="bg-background">
            <Head title="Demo Combobox Field" />

            <div className="w-full">
                <Header title="Demo Combobox Field" subtitle="Showcase untuk AsyncComboboxField dan ComboboxField yang sudah disempurnakan" />
            </div>

            {/* Filter Card */}
            <Card className="m-6">
                <CardHeader>
                    <CardTitle>Filter Demo</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {/* Search Input */}
                        <div>
                            <Label htmlFor="search">Search</Label>
                            <Input
                                id="search"
                                type="text"
                                placeholder="Cari sesuatu..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                            />
                        </div>

                        {/* Static Combobox - Prodi */}
                        <ComboboxField
                            label="Program Studi (Static)"
                            placeholder="Pilih Program Studi"
                            options={setup_prodi.map((prodi) => ({
                                value: prodi.id.toString(),
                                label: prodi.nama_prodi,
                            }))}
                            value={filters.prodi}
                            onValueChange={(value) => handleFilterChange('prodi', value)}
                            searchPlaceholder="Cari program studi..."
                            emptyMessage="Program studi tidak ditemukan"
                        />

                        {/* Dynamic Async Combobox - Kampus */}
                        <AsyncComboboxField
                            label="Kampus (Dynamic API)"
                            placeholder="Pilih Kampus"
                            endpoint="/api/v1/master-data/kampus/search"
                            value={filters.kampus}
                            onValueChange={(value) => handleFilterChange('kampus', value)}
                            searchPlaceholder="Cari kampus..."
                            emptyMessage="Kampus tidak ditemukan"
                        />
                    </div>

                    <div className="flex gap-2">
                        <Button onClick={handleSubmit}>Apply Filters</Button>
                        <Button variant="secondary" onClick={handleReset}>
                            Reset
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Results Card */}
            <Card className="m-6">
                <CardHeader>
                    <CardTitle>Current Filters</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <p>
                            <strong>Search:</strong> {submittedFilters.search || 'Tidak ada'}
                        </p>
                        <p>
                            <strong>Program Studi:</strong>{' '}
                            {submittedFilters.prodi
                                ? setup_prodi.find((p) => p.id.toString() === submittedFilters.prodi)?.nama_prodi || submittedFilters.prodi
                                : 'Tidak dipilih'}
                        </p>
                        <p>
                            <strong>Kampus:</strong>{' '}
                            {submittedFilters.kampus
                                ? setup_kampus.find((k) => k.id.toString() === submittedFilters.kampus)?.nama || submittedFilters.kampus
                                : 'Tidak dipilih'}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Features Card */}
            <Card className="m-6">
                <CardHeader>
                    <CardTitle>Fitur yang Tersedia</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <h3 className="mb-2 font-semibold">ComboboxField (Static)</h3>
                            <ul className="list-inside list-disc space-y-1 text-sm">
                                <li>Search lokal pada data yang ada</li>
                                <li>Support keyboard navigation</li>
                                <li>Clear selection dengan klik ulang</li>
                                <li>Error handling dan validation</li>
                                <li>Custom placeholder dan empty message</li>
                                <li>Responsive dan accessible</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-2 font-semibold">AsyncComboboxField (Dynamic)</h3>
                            <ul className="list-inside list-disc space-y-1 text-sm">
                                <li>Search real-time ke database</li>
                                <li>Debounced search (300ms)</li>
                                <li>Infinite scroll untuk load more</li>
                                <li>Loading states dan indicators</li>
                                <li>Initial options dari server</li>
                                <li>Pagination support</li>
                                <li>Error handling untuk API calls</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;

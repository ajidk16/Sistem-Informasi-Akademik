import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { usePermissionsMap } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import FeederTabs from '../tabs';

interface ConfigProps extends PageProps {
    config: {
        current_page: number;
        per_page: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}



const Index = () => {
    const { perPage, currentPage } = usePage<ConfigProps>().props;


    const permissions = usePermissionsMap([
        'utility.feeder.kurikulum.create',
        'utility.feeder.kurikulum.edit',

    ]);



    return (
        <div className="bg-background">
            <Head title="Kurikulum Feeder" />
            <div className="w-full">
                <Header title="Daftar Kurikulum Feeder" subtitle="Halaman ini digunakan untuk mengelola data Kurikulum Feeder">
                    {permissions['utility.feeder.config.create'] && (
                        <Button variant="primary" className="mb-4" onClick={() => router.get(route('utility.feeder.config.create'))}>
                            <Plus size={16} />
                            Tambah Kurikulum
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <FeederTabs />
                </div>

                <Card className="m-4" id="print">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Daftar Kurikulum Feeder</CardTitle>
                            {/*<div>*/}
                            {/*    <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />*/}
                            {/*</div>*/}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            withFilterPage={true}
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('utility.feeder.config.index')}
                            placeholder="Cari Config Akun..."
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Fakultas</TableHead>
                                        <TableHead>Kode PT</TableHead>
                                        <TableHead>Kode PT ID</TableHead>
                                        <TableHead>URL FEEDER</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableEmpty colSpan={6} message="Tidak ada data Config Feeder yang ditemukan." />
                                </TableBody>
                            </Table>
                        </TableCard>
                        {/*<PagePagination data={paginationData} />*/}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;

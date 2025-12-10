import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Progress } from "@/components/ui/progress";
import { PageProps } from '@/types';
import { usePermissionsMap } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { Download, Plus } from 'lucide-react';
import FeederTabs from '../tabs';
import { useState } from 'react';
import { toast } from 'sonner';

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
    const [menus, setMenus] = useState([
        { id: 1, kode: 'GetListMahasiswa', nama: 'Get List Mahasiswa' },
        { id: 2, kode: 'GetKRS', nama: 'Get Krs' },
    ]);

    const [loadingMenu, setLoadingMenu] = useState(null);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [lastUpdate, setLastUpdate] = useState(0);

    const permissions = usePermissionsMap([
        'utility.feeder.referensi.create',
        'utility.feeder.referensi.edit',

    ]);

    const handleRun = async (kode) => {
        if (loading) return;

        setLoading(true);
        setProgress(0);
        setLoadingMenu(kode);
        setLastUpdate(0);
        try {
            // 1️⃣ Mulai proses di Laravel
            const res = await fetch('/api/process/start', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ kode: kode  })
            });

            const data = await res.json();
            const taskId = data.task_id;

            // 2️⃣ Polling progress setiap 1 detik
            let i = 0;

            const interval = setInterval(async () => {
                const resp = await fetch(`/api/process/progress/${taskId}`);
                const json = await resp.json();
                const percent = json.percent || 0;
                setProgress(json.percent || 0);
                // update waktu terakhir progress berubah
                setLastUpdate(i++);

                // timeout 10 detik jika progress masih 0
                console.log(lastUpdate,"Time")
                if (percent === 0 && lastUpdate > 12) {
                    clearInterval(interval);
                    setLoadingMenu(null);
                    toast.info(`Sinkronisasi ${kode} gagal (timeout, tidak ada progress).`);
                    return;
                }


                if (json.status === "done") {
                    clearInterval(interval);
                    setLoading(false);
                    setProgress(100);
                    toast.success("Sinkronisasi Mahasiswa berhasil!");
                }

                if (json.status === "failed") {
                    clearInterval(interval);
                    setLoading(false);
                    toast.error("Sinkronisasi gagal. Coba lagi.");

                }
            }, 1000);
        } catch (err) {
            toast.error("Terjadi kesalahan sistem "+ err);

            setLoading(false);
        }
    };


    return (
        <div className="bg-background">
            <Head title="Referensi Feeder" />
            <div className="w-full">
                <Header title="Daftar Referensi Feeder" subtitle="Halaman ini digunakan untuk mengelola data Referensi Feeder">
                    {permissions['utility.feeder.config.create'] && (
                        <Button variant="primary" className="mb-4" onClick={() => router.get(route('utility.feeder.config.create'))}>
                            <Plus size={16} />
                            Tambah Referensi
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <FeederTabs />
                </div>

                <Card className="m-4" id="print">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Daftar Referensi Feeder</CardTitle>
                            {/*<div>*/}
                            {/*    <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />*/}
                            {/*</div>*/}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {loading && (
                            <div className="mt-4 space-y-2">
                                <div className="text-sm text-muted-foreground">
                                    Mohon Menunggu...Progress  : {progress}
                                </div>
                                <Progress value={progress} />
                            </div>
                        )}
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
                                        <TableHead>No</TableHead>
                                        <TableHead>Kode Menu</TableHead>
                                        <TableHead>Nama</TableHead>

                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {menus.map((menu, index) => (
                                        <TableRow key={menu.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{menu.kode}</TableCell>
                                            <TableCell>{menu.nama}</TableCell>
                                            <TableCell>
                                                <Button
                                                    onClick={() => handleRun(menu.kode)}
                                                    disabled={loading && loadingMenu === menu.kode}
                                                    variant="primary" className="mb-4"
                                                >
                                                <Download size={16}/>
                                                    {loading && loadingMenu === menu.kode ? `Proses... (${progress}%)` : "Sinkronisasi"}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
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

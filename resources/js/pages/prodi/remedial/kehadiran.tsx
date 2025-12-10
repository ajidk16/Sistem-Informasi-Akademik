import React,{useState} from 'react';
import { Head, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import AppLayout from "@/layouts/app-layout";
import { Header } from '@/components/header';
import { ArrowLeft  } from 'lucide-react';
import { TableBody,TableCard,Table, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FilterSelectInput } from '@/components/shared/filter-select-input';


const initialRows = [
  {
    id: 1,
    nim: "123456789",
    nama: "John Doe",
    status: "hadir"
  },
  {
    id: 2,
    nim: "987654321",
    nama: "Jane Doe",
    status: "izin"
  }
];

const options = [
  { value: "hadir", label: "Hadir" },
  { value: "tidak_hadir", label: "Tidak Hadir" },
  { value: "izin", label: "Izin" }
];

export default function Presensi () {
    const [rows, setRows] = useState(initialRows);
    const [filter, setFilter] = useState({
        set_semua: '',
    });
    const handleStatusChange = (idx: number, value: string) => {
        setRows(prev =>
        prev.map((row, i) =>
            i === idx ? { ...row, status: value } : row
        )
        );
    };
  const handleBack = () => {
        const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
                    const params = Object.fromEntries(searchParams.entries());

                    router.get(route('prodi.remedial.index'), params, {
                        preserveState: true,
                        replace: true,
                    });
    };

  

    return (
        <div className="bg-background">
            <Head title="Presensi Remedial Mahasiswa" />

            <div className="w-full">
                 <Header
                    title="Presensi Remedial Mahasiswa"
                    subtitle={`Menambahkan Presensi remedial baru untuk Mahasiswa `}
                >
                    <Button  variant='outline' onClick={handleBack}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                    </Button>
                </Header>
                <div className="p-6">
                    <Card>
                        <CardHeader>
                            <div className="grid grid-cols-12 gap-6">

                                <div className="col-span-6">
                                    <div className='col-span-4'>Matakuliah</div>
                                    <div className='col-span-8'>IPA</div>
                                </div>
                                 <div className="grid grid-cols-1 col-span-6">
                                    <div className="grid grid-cols-1 col-span-4">
                                        <div className='grid grid-cols-1 col-span-2'>Dosen</div>
                                    </div>
                                    <div className="grid grid-cols-1 col-span-8">
                                        <div className='grid grid-cols-1 col-span-2'>Dr. Syahrizal, S.Kom., M.Kom.</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 col-span-6">
                                    <div className='grid grid-cols-1 col-span-2'>Tanggal </div>
                                    <div className='grid grid-cols-1 col-span-2'>2025-01-01</div>
                                </div>
                                <div className="grid grid-cols-2 col-span-6">
                                    <div className='grid grid-cols-1 col-span-2'>Jam </div>
                                    <div className='grid grid-cols-1 col-span-2'>08:00 - 10:00</div>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            
                        </CardContent>
                    </Card>
                    <Card className='my-4'>
                        <CardContent>
                            <Label>Set Semua ke:</Label>

                            <FilterSelectInput
                                className="my-3 w-1/3"
                                placeholder="Pilih Status"
                                value={filter.set_semua}
                                options={[
                                    { value: 'hadir', label: 'Hadir' },
                                    { value: 'tidak_hadir', label: 'Tidak Hadir' },
                                    { value: 'izin', label: 'Izin' },
                                ]}
                                onChange={(value) => setFilter((prev) => ({
                                    ...prev,
                                    set_semua: value,
                                }))}
                            />

                            <div className="flex gap-2">
                                <Button>Set Status</Button>
                                <Button variant="secondary">Refresh</Button>
                            </div>
                        </CardContent>
                       
                    </Card>
                    <Card className="p-4">
                        <CardHeader>
                            <CardTitle>Informasi Tambahan</CardTitle>
                        </CardHeader>
                          <TableCard className="">
                            <Table className='p-4 '>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-8">#</TableHead>
                                        <TableHead>Matkul</TableHead>
                                        <TableHead>Dosen Pengampun</TableHead>
                                        <TableHead>Tamggal Pertemuan</TableHead>
                                        
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {rows.map((row, idx) => (
                                    <TableRow key={row.id}>
                                    <TableCell className="w-8">{idx + 1}</TableCell>
                                    <TableCell>{row.nim}</TableCell>
                                    <TableCell>{row.nama}</TableCell>
                                    <TableCell className="w-20">
                                        <FilterSelectInput
                                        placeholder="Pilih Status"
                                        value={row.status}
                                        options={options}
                                        onChange={value => handleStatusChange(idx, value)}
                                        />
                                    </TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                        </TableCard>
                    </Card>
                    
                </div>
            </div>
        </div>
    );
};

Presensi.layout = (page: React.ReactNode) => <AppLayout children={page} />;

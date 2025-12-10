import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { Head, usePage, router } from '@inertiajs/react';
import { Printer, SquareCheckBig, Trash } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { InfoItem } from '@/components/shared/info-item';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { toast } from 'sonner';
import { PageProps } from '@/types/index';
import { Khs } from '@/types/trx/khs';
import { useInitials } from '@/hooks/use-initials';
import { Krs } from '@/types/trx/krs';
import { usePermissionsMap } from '@/utils';

// Tipe minimal untuk jadwal kuliah dari controller
interface JadwalKuliahItem {
    id: number;
    mk_kode?: string | null;
    nama?: string | null;
    sks?: number | null;
    jam_mulai?: string | null;
    jam_selesai?: string | null;
    kapasitas?: number | null;
    jumlah_mahasiswa_count: number;
    jumlah_mahasiswa?: number | null;
    kelas?: { id: number; nama?: string | null; kode?: string | null } | null;
    ruang?: { id: number; kode?: string | null; nama?: string | null } | null;
    hari?: { id: number; nama?: string | null } | null;
    dosen?: { id: number; name?: string | null; nama?: string | null; gelar?: string | null } | null;
}

interface FiltersState {
    tahun_akademik_id: string;


}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface IndexProps extends PageProps {

    tahunAkademik: TahunAkademik[];
    khs?: Khs;
    krs?: Krs[];
    jadwal?: JadwalKuliahItem[];

}

const Index = () => {
    const [tampilkan, setTampilkan] = useState(false);
    const [tampilkanKrs, setTampilkanKrs] = useState(true);

    const [tampilkanError, setTampilkanError] = useState(false);
    const getInitials = useInitials();
    const [ambilKrs, setAmbilKrs] = useState(false);
    const { tahunAkademik, khs, krs, jadwal } = usePage<IndexProps>().props;

    // Store KHS data from filter response
    const permissions = usePermissionsMap([
        'prodi.krs-mahasiswa.create',

    ]);

    // state untuk pilihan jadwal saat ambilKrs
    const [selectedJadwal, setSelectedJadwal] = useState<number[]>([]);
    const [isSubmittingKrs, setIsSubmittingKrs] = useState(false);
    // const [progress, setProgress] = useState(13);
    const [timeRemaining, setTimeRemaining] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    // useEffect(() => {
    //     const timer = setTimeout(() => setProgress(66), 500);
    //     return () => clearTimeout(timer);
    // }, []);

    // Calculate time remaining until KRS deadline
    useEffect(() => {
        if (!khs?.tahun_akademik?.waktu_krs_selesai) return;

        const calculateTimeRemaining = () => {
            const deadline = new Date(khs!.tahun_akademik!.waktu_krs_selesai);
            const now = new Date();
            const timeDiff = deadline.getTime() - now.getTime();

            if (timeDiff <= 0) {
                setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

            setTimeRemaining({ days, hours, minutes, seconds });
        };

        // Calculate immediately
        calculateTimeRemaining();

        // Update every second
        const interval = setInterval(calculateTimeRemaining, 1000);

        return () => clearInterval(interval);
    }, [khs?.tahun_akademik?.waktu_krs_selesai]);

    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || '',
        mahasiswa_id: new URLSearchParams(window.location.search).get('mahasiswa_id') || '',
        khs_id: '',

    });

    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(new URLSearchParams(window.location.search).get('mahasiswa_id') || '');

    // Add missing handler used by AsyncComboboxField
    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setSelectedMahasiswa(mahasiswaId);
        setFilters((prevFilters) => ({
            ...prevFilters,
            mahasiswa_id: mahasiswaId,
        }));
    };

    const filterConfigs: FilterConfig[] = [

        {
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: tahunAkademik.map((tahun: TahunAkademik) => ({
                value: tahun.id.toString(),
                label: `${tahun.tahun}`,
            })),
        },

    ];

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };


    const handleFilter = useCallback(() => {
        if (!filters.mahasiswa_id || !filters.tahun_akademik_id) {
            if (!filters.mahasiswa_id) {
                toast.error('Mahasiswa harus dipilih');
                return;
            }

            toast.error('Tahun akademik harus dipilih');
            return;
        }

        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                searchParams.set(key, val);
            }
        });

        router.get(window.location.pathname, Object.fromEntries(searchParams), {
            preserveState: true,
            replace: true,
            onSuccess: (page: { props: IndexProps }) => {
                const { khs } = page.props;
                if (!khs) {
                    toast.info('Data KHS tidak ditemukan, silahkan ambil KRS terlebih dahulu');
                    setTampilkan(false);
                    return;
                }
                if (khs?.status?.nama !== 'AKTIF') {
                    console.log(khs?.status?.nama);
                    toast.error('Status mahasiswa tidak aktif, silahkan hubungi admin');
                    setTampilkan(false);
                    setTampilkanError(true);
                    return;
                }

                setFilters({
                    ...filters,
                    khs_id: khs.id.toString(),
                });
                setTampilkan(true);
                setTampilkanError(false);
            }
        });

    }, [filters]);

    const handleAmbilKrs = () => {
        setAmbilKrs(!ambilKrs);
        setTampilkanKrs(!tampilkanKrs);
        setSelectedJadwal([]);
    };

    const toggleSelectJadwal = (id: number, checked: boolean) => {
        setSelectedJadwal((prev) => {
            const set = new Set(prev);
            if (checked) {
                set.add(id);
            } else {
                set.delete(id);
            }
            return Array.from(set);
        });
    };
    const isKrsDeadlinePassed = () => {
        if (!khs?.tahun_akademik?.waktu_krs_selesai) return false;

        const deadline = new Date(khs.tahun_akademik.waktu_krs_selesai);
        const now = new Date();
        return now > deadline;
    };

    const handleAmbilSelected = () => {
        if (selectedJadwal.length === 0) {
            toast.error('Pilih minimal satu jadwal kuliah');
            return;
        }
        if (!filters.mahasiswa_id || !filters.tahun_akademik_id) {
            toast.error('Mahasiswa dan Tahun Akademik wajib diisi');
            return;
        }

        setIsSubmittingKrs(true);

        router.post(route('prodi.krs-mahasiswa.store'), {
            mahasiswa_id: Number(filters.mahasiswa_id),
            tahun_akademik_id: filters.tahun_akademik_id,
            khs_id: filters.khs_id,
            jadwal_ids: selectedJadwal,
        }, {
            preserveState: true,
            onSuccess: () => {
                toast.success('KRS berhasil ditambahkan');
                setAmbilKrs(false);
                setTampilkanKrs(true);
                setSelectedJadwal([]);
                // refresh data agar tabel KRS terupdate
                handleFilter();
            },
            onError: (error) => {

                toast.error('Gagal mengambil KRS, silahkan coba lagi ' + error.message);
            },
            onFinish: () => {
                setIsSubmittingKrs(false);
            }
        });
    };


    const fmtKelas = (j: JadwalKuliahItem) => j.kelas?.nama ?? j.kelas?.kode ?? '-';
    const fmtDosen = (j: JadwalKuliahItem) => {
        const nama = j.dosen?.nama ?? j.dosen?.name ?? '';
        const gelar = j.dosen?.gelar ?? '';
        return `${nama}${gelar ? ` ${gelar}` : ''}` || '-';
    };
    const kapasitasPct = (j: JadwalKuliahItem) => {
        const total = j.kapasitas ?? 0;
        const terisi = j.jumlah_mahasiswa_count ?? 0;
        if (total <= 0) return 0;
        return Math.min(100, Math.round((terisi / total) * 100));
    };

    // Helper functions for KRS table
    const formatWaktu = (item: Krs, idx: number) => {
        // Extract schedule info from jadwal relationship
        if (item.jadwal) {
            const hari = item.jadwal.hari.nama ?? '';
            const mulai = item.jadwal.jam_mulai ?? '';
            const selesai = item.jadwal.jam_selesai ?? '';
            return `${hari} ${mulai && selesai ? `${mulai} - ${selesai}` : ''}`.trim();
        }
        return '-';
    };

    const formatRuang = (item: Krs) => {
        // Extract room info from jadwal relationship
        if (item.jadwal) {
            return item.jadwal.ruang.nama ??
                '-';
        }
        return '-';
    };

    const getKodeMk = (item: Krs) => {
        // Get course code from KRS data or MK relationship
        return item.mk_kode ?? item.mk?.kode ?? '-';
    };

    const getNamaMk = (item: Krs) => {
        // Get course name from KRS data or MK relationship
        return item.mk_nama ?? item.mk?.nama ?? '-';
    };

    const getSks = (item: Krs) => {
        // Get SKS from KRS data or MK relationship
        return item.sks ?? item.mk?.sks ?? 0;
    };

    const getNamaDosen = (item: Krs) => {
        // Get lecturer name from dosen relationship
        if (item.dosen) {
            const nama = item.dosen.name ?? '';
            const gelar = item.dosen.gelar ?? '';
            return `${nama}${gelar ? ` ${gelar}` : ''}` || '-';
        }
        return '-';
    };
    const KrsDeadlineMessage = () => {
        if (!isKrsDeadlinePassed() || !khs?.tahun_akademik?.waktu_krs_selesai) return null;

        const deadline = new Date(khs.tahun_akademik.waktu_krs_selesai);
        const formattedDeadline = deadline.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <Card className="m-4 border-red-200 bg-red-50">
                <CardContent className="py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-red-800">Waktu Pengisian KRS Telah Berakhir</h3>
                            <p className="text-red-700 mt-1">
                                Batas waktu pengisian KRS telah berakhir pada <span className="font-semibold">{formattedDeadline}</span>.
                                Silakan hubungi bagian akademik untuk informasi lebih lanjut.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    };

    return (
        <div className="bg-background">
            <Head title="KRS Mahasiswa" />
            <div className="w-full">
                <Header title="KRS Mahasiswa" />
            </div>
            <Card className="m-4">

                <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <AsyncComboboxField
                            label="Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={selectedMahasiswa}
                            onValueChange={handleMahasiswaSelect}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Mahasiswa tidak ditemukan"
                        />
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value ?? '')}
                            />
                        ))}
                    </div>
                    <Button className="mt-4" onClick={handleFilter}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>
            {tampilkan && (
                <>
                    <Card className="m-4">
                        <CardHeader>
                            <CardTitle>Data Mahasiswa</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                                <div className="">
                                    <Avatar className="h-50 w-50 overflow-hidden rounded-full">
                                        <AvatarImage src={''} alt={(khs?.mahasiswa?.nama ?? '')} />
                                        <AvatarFallback className="rounded-lg bg-neutral-200 text-black  text-3xl dark:bg-neutral-700 dark:text-white">
                                            {getInitials(khs?.mahasiswa?.nama ?? '')}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="Mahasiswa" value={khs?.mahasiswa?.nama ?? '-'} subvalue="A" />
                                    <InfoItem label="Program Studi" value={khs?.prodi?.nama_prodi ?? '-'} subvalue="T1 - S1" />
                                    <InfoItem label="Pegawai P.A" value="Belum diset" />
                                    <InfoItem label="Sesi / Jumlah SKS" value="Belum diset" />
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="NIM/Kode APL" value={khs?.mahasiswa?.nim ?? '-'} />
                                    <InfoItem label="Program/Kelompok" value={khs?.program?.nama ?? '-'} subvalue={khs?.program?.kode ?? '-'} />
                                    <InfoItem label="Masa Studi" value="20241 − 20302" />
                                    <InfoItem label="Status Awal/Smst/Mhsw" value="Peserta Didik Baru" subvalue="B" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    {isKrsDeadlinePassed() && (
                        <KrsDeadlineMessage />
                    )}
                    <Card className="m-4">
                        <CardContent className="text-center py-6">
                            <div className="flex items-center justify-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Batas Pengisian KRS
                                </h3>
                            </div>

                            {khs?.tahun_akademik?.waktu_krs_selesai ? (
                                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-6">
                                    {/* Days */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px]">
                                            <div className="text-2xl sm:text-3xl lg:text-5xl font-bold text-center">
                                                {timeRemaining.days.toString().padStart(2, '0')}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full shadow-md"></div>
                                        </div>
                                        <span className="text-xs sm:text-sm font-medium text-gray-600 mt-2">HARI</span>
                                    </div>

                                    {/* Separator */}
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-400 animate-pulse">
                                        :
                                    </div>

                                    {/* Hours */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px]">
                                            <div className="text-2xl sm:text-3xl lg:text-5xl font-bold text-center">
                                                {timeRemaining.hours.toString().padStart(2, '0')}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full shadow-md"></div>
                                        </div>
                                        <span className="text-xs sm:text-sm font-medium text-gray-600 mt-2">JAM</span>
                                    </div>

                                    {/* Separator */}
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-400 animate-pulse">
                                        :
                                    </div>

                                    {/* Minutes */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px]">
                                            <div className="text-2xl sm:text-3xl lg:text-5xl font-bold text-center">
                                                {timeRemaining.minutes.toString().padStart(2, '0')}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full shadow-md"></div>
                                        </div>
                                        <span className="text-xs sm:text-sm font-medium text-gray-600 mt-2">MENIT</span>
                                    </div>

                                    {/* Separator */}
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-400 animate-pulse">
                                        :
                                    </div>

                                    {/* Seconds */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] animate-pulse">
                                            <div className="text-2xl sm:text-3xl lg:text-5xl font-bold text-center">
                                                {timeRemaining.seconds.toString().padStart(2, '0')}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full shadow-md"></div>
                                        </div>
                                        <span className="text-xs sm:text-sm font-medium text-gray-600 mt-2">DETIK</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-6 p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-gray-600 font-medium">Batas waktu KRS tidak tersedia</p>
                                            <p className="text-sm text-gray-500 mt-1">Silahkan hubungi admin untuk informasi lebih lanjut</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                    <Card className="m-4">
                        <CardContent>
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <Button className="bg-yellow-500 text-white hover:bg-yellow-600">
                                        <Printer size={16} />
                                        LRS
                                    </Button>
                                    <Button className="bg-green-500 text-white hover:bg-green-600">
                                        <Printer size={16} />
                                        KRS
                                    </Button>
                                    <Button>
                                        <Printer size={16} />
                                        UTS
                                    </Button>
                                </div>
                                <div className="flex items-center gap-2">
                                    {permissions['prodi.krs-mahasiswa.create'] && (
                                        <Button
                                            className="bg-green-500 text-white hover:bg-green-600 disabled:bg-gray-400"
                                            onClick={handleAmbilKrs}
                                            disabled={isKrsDeadlinePassed()}
                                        >
                                            <SquareCheckBig size={16} />
                                            Ambil KRS
                                        </Button>
                                    )}
                                    {/* <Button className="bg-yellow-500 text-white hover:bg-yellow-600">
                                        <SquareCheckBig size={16} />
                                        Ambil Paket
                                    </Button>
                                    <Button variant="destructive">
                                        <Trash size={16} />
                                        Hapus Semua
                                    </Button> */}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Tabel KRS Saat Ini (dinamis sebelum !ambilKrs) */}
                    <Card className={cn('m-4', !tampilkanKrs && 'hidden')}>
                        <CardHeader>
                            <CardTitle>KRS Saat Ini</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Waktu Kuliah</TableHead>
                                        <TableHead>Ruang</TableHead>
                                        <TableHead>Kode</TableHead>
                                        <TableHead>Matakuliah</TableHead>
                                        <TableHead>SKS</TableHead>
                                        <TableHead>Dosen</TableHead>
                                        <TableHead>Opsi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {krs && krs.length > 0 ? (
                                        krs.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1}</TableCell>
                                                <TableCell>{formatWaktu(item, idx)}</TableCell>
                                                <TableCell>{formatRuang(item)}</TableCell>
                                                <TableCell>{getKodeMk(item)}</TableCell>
                                                <TableCell>{getNamaMk(item)}</TableCell>
                                                <TableCell>{getSks(item)}</TableCell>
                                                <TableCell>{getNamaDosen(item)}</TableCell>
                                                <TableCell>
                                                    {/*<Button variant="destructive" size="icon" aria-label="Hapus">*/}
                                                    {/*    <Trash size={16} />*/}
                                                    {/*</Button>*/}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={8} className="text-center text-muted-foreground">
                                                Belum ada KRS untuk filter yang dipilih.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    <Card className={cn('m-4', !ambilKrs && 'hidden')}>
                        <CardHeader>
                            <CardTitle>Daftar KRS</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Pilih jadwal yang ingin diambil kemudian klik "Ambil yang Dipilih"</span>
                                {permissions['prodi.krs-mahasiswa.create'] && (
                                    <Button onClick={handleAmbilSelected} disabled={selectedJadwal.length === 0 || isSubmittingKrs} className="bg-green-600 text-white hover:bg-green-700">
                                        {isSubmittingKrs ? (
                                            <>
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                Menyimpan...
                                            </>
                                        ) : (
                                            `Ambil yang Dipilih (${selectedJadwal.length})`
                                        )}
                                    </Button>
                                )}
                            </div>
                            <Tabs defaultValue="semua">
                                <TabsList className="flex flex-wrap gap-2">
                                    <TabsTrigger value="semua">Semua</TabsTrigger>
                                    {/*<TabsTrigger value="senin">Senin</TabsTrigger>*/}
                                    {/*<TabsTrigger value="selasa">Selasa</TabsTrigger>*/}
                                    {/*<TabsTrigger value="rabu">Rabu</TabsTrigger>*/}
                                    {/*<TabsTrigger value="kamis">Kamis</TabsTrigger>*/}
                                    {/*<TabsTrigger value="jumat">Jumat</TabsTrigger>*/}
                                    {/*<TabsTrigger value="sabtu">Sabtu</TabsTrigger>*/}
                                </TabsList>
                                <TabsContent value="semua">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>No</TableHead>
                                                <TableHead>Kode</TableHead>
                                                <TableHead>
                                                    <InfoItem value="Matakuliah" subvalue="SKS" />
                                                </TableHead>
                                                <TableHead>Dosen</TableHead>
                                                <TableHead>Kelas</TableHead>
                                                <TableHead>Waktu</TableHead>
                                                <TableHead>Kapasitas</TableHead>
                                                <TableHead>Ambil</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {jadwal && jadwal.length > 0 ? (
                                                jadwal.map((j, idx) => (
                                                    <TableRow key={j.id}>
                                                        <TableCell>{idx + 1}</TableCell>
                                                        <TableCell>
                                                            <InfoItem value={j.mk_kode ?? '-'} subvalue={String(khs?.tahun_akademik_id ?? '')} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <InfoItem value={j.nama ?? '-'} subvalue={String(j.sks ?? 0)} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <InfoItem value={fmtDosen(j)} subvalue={''} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <InfoItem value={fmtKelas(j)} subvalue={'R'} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <InfoItem value={j.hari?.nama ?? '-'} subvalue={`${j.jam_mulai ?? ''} - ${j.jam_selesai ?? ''}`} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <InfoItem value={j.ruang?.kode ?? '-'} subvalue={''} />
                                                            <Progress value={kapasitasPct(j)} className="w-[60%]" />
                                                            <span>{(j.jumlah_mahasiswa_count ?? 0)}/{(j.kapasitas ?? 0)}</span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Checkbox disabled={isKrsDeadlinePassed() || Number(j.jumlah_mahasiswa_count) >= Number(j.kapasitas)} checked={selectedJadwal.includes(j.id)} onCheckedChange={(v) => toggleSelectJadwal(j.id, Boolean(v))} />
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                                                        Jadwal kuliah tidak tersedia untuk filter ini.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </TabsContent>
                                {/* Catatan: Tab per hari dapat dipecah bila diperlukan; untuk sekarang gunakan 'Semua' */}
                            </Tabs>
                        </CardContent>
                    </Card>
                </>
            )}

            {tampilkanError && (
                <Card className="m-4 p-0 overflow-hidden">
                    <div className="bg-red-800 px-4 py-2 text-white font-semibold">Error</div>
                    <CardContent className="bg-gray-50">
                        <div className="space-y-4 text-gray-800">
                            <p>
                                Mahasiswa <span className="font-bold uppercase">{khs?.mahasiswa?.nama ?? '-'}</span>
                                {khs?.mahasiswa?.nim ? <span className="ml-1">{khs.mahasiswa.nim}</span> : null} tidak dapat mengambil KRS.
                                <br />
                                Berikut adalah alasannya:
                            </p>
                            <hr className="border-gray-300" />
                            <div className="space-y-1">
                                <p>
                                    Status mahasiswa: <span className="font-semibold">{khs?.status?.nama ?? 'Tidak diketahui'}</span>.
                                </p>
                                <p>Mahasiswa dengan status ini tidak dapat mengambil KRS.</p>
                                <p>Hanya mahasiswa Aktif saja yg boleh mengambil KRS.</p>
                                <p>Hubungi BAA untuk informasi status mahasiswa.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;

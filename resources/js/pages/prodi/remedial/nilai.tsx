import React,{useState} from 'react';
import { Head, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import AppLayout from "@/layouts/app-layout";
import { Header } from '@/components/header';
import { ArrowLeft  } from 'lucide-react';
import { Remedial } from '@/types/prodi/remedial';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList,TabsTrigger } from '@/components/ui/tabs';



export default function Presensi ({remedial}:{remedial:Remedial}) {

    const [nilai, setNilai] = useState({
        presensi: remedial.presensi ?? 0,
        ujian: remedial.ujian,
        total: remedial.presensi + remedial.ujian,
    });

    const handleInputChange = (field: keyof typeof nilai, value: number) => {
        const nextFilters = {
            ...nilai,
            [field]: value,

        };
        if(nextFilters.presensi + nextFilters.ujian > 100){
            toast.info('Total nilai tidak boleh lebih dari 100');
            return;
        }
        setNilai({
            ...nilai,
            [field]: value,
            total: nextFilters.presensi + nextFilters.ujian,
        });



    };

    const handleSubmit = () => {
        router.post(route('prodi.remedial.nilai.store',remedial.id), {
            presensi: nilai.presensi,
            ujian: nilai.ujian,
        },
        {
            onSuccess: () => {
                toast.success('data berhasil disimpan');
            },
            onError: (data) => {
                toast.error(data.message);
            },
        }
        );
    }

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
            <Head title="Nilai Remedial " />

            <div className="w-full">
                 <Header
                    title={`Nilai Remedial ${remedial.nama}`}
                    subtitle={`Nilai Remedial ${remedial.tahun_akademik.tahun} - ${remedial.prodi.nama_prodi} - ${remedial.nama}`}
                >
                    <Button  variant='outline' onClick={handleBack}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                    </Button>
                </Header>
                <div className="p-6 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="grid grid-cols-2">
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Tahun Akademik </div>

                                    <div className="col-span-9 ">: {remedial.tahun_akademik.tahun}</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Program Studi </div>
                                    <div className="col-span-9 ">: {remedial.prodi.nama_prodi}</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Matakuliah </div>
                                    <div className="col-span-9 ">: {remedial.nama}</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Dosen </div>
                                    <div className="col-span-9 ">: {remedial.dosen.name}</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">SKS </div>
                                    <div className="col-span-8 ">: 2</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Kelas </div>
                                    <div className="col-span-9 ">: {remedial.kelas.nama}</div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12 ">
                                    <div className="col-span-3 font-bold">Jdwl Kuliah </div>
                                    <div className="col-span-9 ">: {remedial.hari.nama}</div>
                                </div>

                            </div>
                        </CardHeader>
                        <CardContent>

                        </CardContent>
                    </Card>


                {/* Tabs Section */}
                <Tabs defaultValue="bobot-penilaian" className="space-y-2">
                    <div className="rounded-lg border border-gray-200 bg-white p-1 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <TabsList className="grid w-full grid-cols-2 gap-1 bg-transparent">
                            <TabsTrigger
                                value="bobot-penilaian"
                                className="font-medium transition-all duration-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400"
                            >
                                Bobot Penilaian
                            </TabsTrigger>
                            <TabsTrigger
                                value="nilai-mahasiswa"
                                disabled={nilai.total === 100 ? false : true}
                                className="font-medium transition-all duration-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400"
                            >
                                Nilai Mahasiswa
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="bobot-penilaian" className="space-y-4">
                        <Card className='my-4'>
                            <CardHeader>
                                <CardTitle>Bobot Nilai</CardTitle>
                            </CardHeader>
                            <CardContent>

                            <div className="col-span-1 grid grid-col-2 mb-3">
                                <div className="col-span-1 grid grid-cols-12">
                                    <div className="col-span-2 mb-3">
                                        <Label>Urutan</Label>
                                    </div>
                                    <div className="col-span-3 flex mb-3">
                                        <Input placeholder="Masukkan Ujian" type="number" min={0} max={100} value={nilai.ujian} />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-col-2">
                                <div className="col-span-1 grid grid-cols-12">
                                    <div className="col-span-2 mb-3">
                                        <Label>Presensi</Label>
                                    </div>
                                    <div className="col-span-3 flex mb-3">
                                        <Input placeholder="Masukkan Presensi" type="number" min={0} max={100} value={nilai.presensi} onChange={(e) => handleInputChange('presensi', Number(e.target.value))} />
                                        <div className="justify-center flex items-center">
                                            %
                                        </div>
                                    </div>

                                </div>
                                <div className="col-span-1 grid grid-cols-12">
                                    <div className="col-span-2">
                                        <Label>Ujian</Label>
                                    </div>
                                    <div className="col-span-3 mb-3 flex">
                                        <Input placeholder="Masukkan Nilai" value={nilai.ujian} onChange={(e) => handleInputChange('ujian', Number(e.target.value))} />
                                        <div className="justify-center flex items-center">
                                            %
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-1 grid grid-cols-12">
                                    <div className="col-span-2">
                                        <Label>Total</Label>
                                    </div>
                                    <div className="col-span-3 flex">
                                        <Input placeholder="Masukkan Nilai" disabled value={nilai.total} />
                                        <div className="justify-center flex items-center">
                                            %
                                        </div>
                                    </div>
                                </div>

                            </div>


                            <div className="flex gap-2 my-3">
                                <Button  variant='outline' onClick={handleBack}>
                                        <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                                </Button>
                                <Button onClick={handleSubmit}>Simpan</Button>
                            </div>
                            </CardContent>

                        </Card>
                    </TabsContent>

                    <TabsContent value="nilai-mahasiswa" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Nilai Mahasiswa</CardTitle>
                            </CardHeader>
                        </Card>
                    </TabsContent>
                </Tabs>


                </div>
            </div>
        </div>
    );
};

Presensi.layout = (page: React.ReactNode) => <AppLayout children={page} />;

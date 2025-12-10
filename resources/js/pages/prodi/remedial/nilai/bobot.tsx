import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React,{useState} from 'react';
import { router } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Remedial } from '@/types/prodi/remedial';
import { toast } from 'sonner';
const BobotPenilaian = ({remedial}:{remedial:Remedial}) => {
     const [nilai, setNilai] = useState({
        presensi: remedial.presensi ?? 0,
        ujian: remedial.ujian ?? 0,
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
         <Card className='my-4'>
                        <CardHeader>
                            <CardTitle>Bobot Nilai</CardTitle>
                        </CardHeader>
                        <CardContent>
                            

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
    )
}

export default BobotPenilaian;
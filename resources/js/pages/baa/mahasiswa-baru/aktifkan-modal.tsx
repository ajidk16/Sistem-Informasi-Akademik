import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { PmbFormulir } from '@/types/pmb/formulir-pmb';
import { useForm } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
interface AddModalProps {
    pmb: PmbFormulir;
    tahun_akademik: TahunAkademik;
    kurikulum: Kurikulum;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

type Errors = Record<string, string>;

type FormData = {
    id: number;
    tahun_akademik_id: string;
    kurikulum_id: string;
    status: boolean;
};

const AktifkanModal = ({ open, pmb, tahun_akademik, kurikulum, onOpenChange }: AddModalProps) => {
    const {
        data,
        setData,
        processing,
        post,
        reset,
        errors: _errors,
    } = useForm<FormData>({
        id: pmb.id,
        tahun_akademik_id: '',
        kurikulum_id: '',
        status: false,
    });

    const error: Errors = _errors;

    const hardcode = [
        {
            label: 'cama',
            value: {
                big: pmb.nama,
                small: pmb.nopmb,
            },
        },
        {
            label: 'Program Studi',
            value: {
                big: pmb.prodi.nama_prodi,
                small: pmb.prodi.kode_prodi,
            },
        },
        {
            label: 'Program Pendidikan',
            value: {
                big: pmb.program.nama,
                small: pmb.program.kode,
            },
        },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Replace with your actual submit logic (e.g., Inertia.post)
        const payload = {
            id: pmb.id,
            tahun_akademik_id: data.tahun_akademik_id,
            kurikulum_id: data.kurikulum_id,
        };
        post(route('baa.mahasiswa-baru.store'), {
            data: payload,
            onSuccess: () => {
                toast.success('Mahasiswa berhasil ditambahkan');
                reset();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        });
        // Inertia.post('/your-endpoint', payload);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="md:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Pemrosesan NIM</DialogTitle>
                </DialogHeader>

                <ScrollArea className="h-[80svh] md:h-[80svh]">
                    <div className="mb-4 rounded-md bg-muted p-4 text-sm">
                        <div className="mb-2 font-medium">
                            Anda akan memproses NPM dari Cama (Calon Mahasiswa) <span className="font-semibold">{pmb.nama}</span>
                        </div>
                        <ul className="mb-2 list-disc pl-5">
                            <li>Pastikan data Cama dan setup BIPOT sudah benar.</li>
                            <li>Setelah memperoleh NPM, mahasiswa dapat memulai aktivitas akademik.</li>
                        </ul>
                        <div className="mb-2">Berikut adalah beberapa langkah yang akan dilakukan oleh SIA secara otomatis:</div>
                        <ol className="list-decimal space-y-1 pl-5">
                            <li>Data diri Cama akan disalin ke data mahasiswa.</li>
                            <li>History bipot &amp; pembayaran akan ditransfer ke data mahasiswa.</li>
                            <li>Membuat data akademik semester 1.</li>
                            <li>
                                SIA akan membuatkan NIM Sementara, hingga BAAK/Cama bisa memastikan untuk tidak berpindah PRODI selama 1 semester.
                            </li>
                            <li>Membuat data akademik semester 1.</li>
                        </ol>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-4">
                            <FilterSelectInput
                                label="Tahun Akademik"
                                name="tahun_akademik"
                                placeholder="Pilih Tahun Akademik"
                                value={data.tahun_akademik_id}
                                onChange={(value) => setData('tahun_akademik_id', value)}
                                options={
                                    Array.isArray(tahun_akademik)
                                        ? tahun_akademik.map((item: TahunAkademik) => ({
                                              label: item.tahun,
                                              value: item.id.toString(),
                                          }))
                                        : []
                                }
                                error={error.tahun_akademik_id}
                            />
                            <FilterSelectInput
                                label="Kurikulum"
                                name="kurikulum"
                                placeholder="Pilih kurikulum"
                                value={data.kurikulum_id}
                                onChange={(value) => setData('kurikulum_id', value)}
                                options={
                                    Array.isArray(kurikulum)
                                        ? kurikulum.map((item: Kurikulum) => ({
                                              label: item.nama,
                                              value: item.id.toString(),
                                          }))
                                        : []
                                }
                                error={error.kurikulum_id}
                            />

                            <div className="grid grid-cols-1 gap-3">
                                {hardcode.map((item, index) => (
                                    <div className="flex flex-row items-center gap-3" key={index}>
                                        <Label className="w-1/3 text-muted-foreground capitalize">{item.label}</Label>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{item.value.big}</span>
                                            <span className="text-xs text-muted-foreground">{item.value.small}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <Button variant="secondary" type="button" onClick={() => onOpenChange(false)}>
                                Tutup
                            </Button>
                            <Button variant="primary" disabled={processing} type="submit">
                                {processing && <LoaderIcon size={16} />}
                                Simpan
                            </Button>
                        </div>
                    </form>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default AktifkanModal;

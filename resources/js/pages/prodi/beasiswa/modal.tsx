import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useModalStore } from '@/pages/prodi/beasiswa/store';
import { Fakultas } from '@/types/master-data/fakultas';
import { BiayaStudi } from '@/types/master-data/referensi/biaya-studi';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

type DataProps = {
    setup_fakultas: Fakultas[];
    biaya_studi_id: BiayaStudi[];
};

const Modal = () => {
    const { biaya_studi_id } = usePage<DataProps>().props;

    const { isOpen, modalData, modalType, closeModal } = useModalStore();

    const {
        data,
        setData,
        post,
        reset,
        processing,
        errors: _errors,
    } = useForm({
        mahasiswa_id: '',
        biodata_id: '',
        prodi_id: '',
        jenis_pembiayaan_id: '',
        nik: '',
        nokk: '0',
        bank: '',
        nama_rekening: '',
        nomor_rekening: '',
        nomor_kip: '',
        nomor_ukt: '',
        nomor_disdik: '',
    });

    useEffect(() => {
        if (modalType === 'ajukan' && modalData) {
            setData('jenis_pembiayaan_id', modalData.jenis_pembiayaan_id.toString());
            setData('mahasiswa_id', modalData.id.toString());
            setData('biodata_id', modalData.biodata_id.toString());
            setData('nik', modalData.biodata.nik ?? '');
            setData('nokk', modalData.biodata.nokk ?? '0');
            setData('bank', modalData.biodata_rekening?.bank ?? '');
            setData('nama_rekening', modalData.biodata_rekening?.nama_rekening ?? '');
            setData('nomor_rekening', modalData.biodata_rekening?.nomor_rekening ?? '');
            setData('nomor_kip', modalData.biodata_rekening?.nomor_kip ?? '');
            setData('nomor_ukt', modalData.biodata_rekening?.nomor_ukt ?? '');
            setData('nomor_disdik', modalData.biodata_rekening?.nomor_disdik ?? '');
        }
    }, [modalData, modalType, setData]);

    const error: Errors = _errors;

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(modalType === 'ajukan' ? 'Kegiatan berhasil diperbarui' : 'Kegiatan berhasil ditambahkan');
                reset();
                handleClose();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        // return
        if (modalType === 'ajukan') {
            post(route('prodi.beasiswa.store'), options);
        }
    };

    const handleClose = () => {
        closeModal();
    };

    return (
        <Dialog open={modalType === 'ajukan' && isOpen} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Set Beasiswa</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Mahasiswa</h4>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                {modalData?.nim} - {modalData?.nama}
                            </p>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Program Studi</h4>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                {modalData?.prodi?.kode_prodi} - {modalData?.prodi?.nama_prodi}
                            </p>
                        </div>
                        <ComboboxField
                            label="Jenis Pembiayaan"
                            name="jenis_pembiayaan_id"
                            placeholder="Pilih jenis pembiayaan"
                            options={biaya_studi_id.map((jenis) => ({
                                value: jenis.id.toString(),
                                label: `${jenis.kode} - ${jenis.nama}`,
                            }))}
                            onChange={(value) => setData('jenis_pembiayaan_id', value)}
                            value={data.jenis_pembiayaan_id}
                        />
                        <Field
                            label="No KTP"
                            name="nik"
                            type="text"
                            placeholder="Masukkan nomor KTP"
                            value={data.nik}
                            setValue={(value) => setData('nik', value)}
                            error={error.nik}
                        />
                        <Field
                            label="No KK"
                            name="nokk"
                            type="text"
                            placeholder="Masukkan nomor KK"
                            value={data.nokk}
                            setValue={(value) => setData('nokk', value)}
                            error={error.nokk}
                        />
                        <Field
                            label="Nama Bank"
                            name="bank"
                            type="text"
                            placeholder="Masukkan nama bank"
                            value={data.bank}
                            setValue={(value) => setData('bank', value)}
                            error={error.bank}
                        />
                        <Field
                            label="Nama Rekening"
                            name="nama_rekening"
                            type="text"
                            placeholder="Masukkan nama rekening"
                            value={data.nama_rekening}
                            setValue={(value) => setData('nama_rekening', value)}
                            error={error.nama_rekening}
                        />
                        <Field
                            label="No Rekening"
                            name="nomor_rekening"
                            type="text"
                            placeholder="Masukkan nomor rekening"
                            value={data.nomor_rekening}
                            setValue={(value) => setData('nomor_rekening', value)}
                            error={error.nomor_rekening}
                        />
                        <Field
                            label="No KIP"
                            name="nomor_kip"
                            type="text"
                            placeholder="Masukkan nomor KIP"
                            value={data.nomor_kip}
                            setValue={(value) => setData('nomor_kip', value)}
                            error={error.nomor_kip}
                        />
                        <Field
                            label="No UKT"
                            name="nomor_ukt"
                            type="text"
                            placeholder="Masukkan nomor UKT"
                            value={data.nomor_ukt}
                            setValue={(value) => setData('nomor_ukt', value)}
                            error={error.nomor_ukt}
                        />
                        <Field
                            label="No Disdik"
                            name="nomor_disdik"
                            type="text"
                            placeholder="Masukkan nomor disdik"
                            value={data.nomor_disdik}
                            setValue={(value) => setData('nomor_disdik', value)}
                            error={error.nomor_disdik}
                        />
                    </div>
                    <div className="mt-4 flex justify-end">
                        <Button variant="primary" type="submit" onClick={() => console.log('Form submitted')}>
                            {processing && <LoaderIcon size={16} />}
                            {modalType === 'ajukan' ? 'Perbarui' : 'Simpan'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;

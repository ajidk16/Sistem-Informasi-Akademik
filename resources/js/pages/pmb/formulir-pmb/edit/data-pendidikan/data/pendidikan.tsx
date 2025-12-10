/* eslint-disable react-hooks/rules-of-hooks */
import { FieldConfig } from '@/components/shared/input-generator';
import { DataPendidikan } from '@/types/mahasiswa/biodata';
import { usePage } from '@inertiajs/react';
import { useMemo } from 'react';

type DataPendidikanProps = {
    dataPendidikan: DataPendidikan | null;
};

export const pendidikan = (): FieldConfig[] => {
    const { dataPendidikan } = usePage<DataPendidikanProps>().props;

    return useMemo(
        () => [
            {
                name: 'sekolah_id',
                label: 'Sekolah',
                placeholder: 'Pilih Sekolah',
                defaultValue: dataPendidikan?.sekolah?.id?.toString() ?? '',
                type: 'combobox',
                required: true,
                endpoint: route('filter.sekolah').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'jurusan_sekolah_id',
                label: 'Jurusan Sekolah',
                placeholder: 'Pilih Jurusan Sekolah',
                defaultValue: dataPendidikan?.jurusan_sekolah?.id?.toString() ?? '',
                type: 'combobox',
                required: true,
                endpoint: route('filter.jurusan-sekolah').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'alamat_sekolah',
                label: 'Alamat Sekolah',
                placeholder: 'Masukkan alamat sekolah',
                defaultValue: dataPendidikan?.alamat_sekolah ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'nisn',
                label: 'NISN',
                placeholder: 'Masukkan NISN',
                defaultValue: dataPendidikan?.nisn ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'no_ijazah',
                label: 'No. Ijazah',
                placeholder: 'Masukkan No. Ijazah',
                defaultValue: dataPendidikan?.no_ijazah ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'tahun_lulus',
                label: 'Tahun Lulus',
                placeholder: 'Masukkan Tahun Lulus',
                defaultValue: dataPendidikan?.tahun_lulus ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'nilai_un',
                label: 'Nilai UN',
                placeholder: 'Masukkan nilai UN',
                defaultValue: dataPendidikan?.nilai_un ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'nilai_rapor',
                label: 'Nilai Rapor',
                placeholder: 'Masukkan nilai rapor',
                defaultValue: dataPendidikan?.nilai_rapor ?? '',
                type: 'text',
                required: true,
            },
        ],
        [dataPendidikan],
    );
};

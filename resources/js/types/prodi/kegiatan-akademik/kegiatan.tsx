import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { JenisAktivitas } from './jenis-aktivitas';

export interface KegiatanResponse {
    id: string;
    qrcode: string | null;
    token: string | null;
    tanggal: string;
    kode_kegiatan: string;
    nama: string;
    materi: string;
    keterangan: string;
    tahun_akademik_id: number;
    jenis_aktivitas_id: number;
    kampus_id: number | null;
    fakultas_id: number;
    file: string | null;
    file_2: string | null;
    materi_sertifikat: string | null;
    format_nomor: string;
    pejabat: string;
    status: boolean;
    created_by: number;
    updated_by: number;
    created_at: string;
    updated_at: string;
    fakultas: Fakultas;
    tahun_akademik: TahunAkademik;
    jenis_aktivitas: JenisAktivitas;
}

export type Errors = Record<string, string>;

export type InputKegiatan = {
    tahun_akademik_id: string;
    jenis_aktivitas_id: string;
    kode_kegiatan: string;
    tanggal: string;
    file: File | null;
    file_2: File | null;
    nama: string;
    fakultas_id: string;
    materi: string;
    keterangan: string;
    pejabat: string;
    format_nomor: string;
    status: boolean;
};

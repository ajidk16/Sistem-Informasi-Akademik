import { TahunAkademik } from "@/types/kabaa/tahun-akademik";

export interface Kurikulum {
    id: number;
    prodi_id: string;
    kode: string;
    sk: string;
    nama: string;
    tahun_akademik_id: number;
    nama_sesi: string;
    jml_sesi: number;
    sks_wajib: number;
    sks_pilihan: number;
    total_sks: number;
    status: boolean;
    finalisasi_oleh_dosen: boolean;
    tahun_akademik?: TahunAkademik; // Optional relation to TahunAkademik
    created_at?: string;
    updated_at?: string;
}

export interface KurikulumLink {
    url: string | null;
    label: string;
    active: boolean;
}

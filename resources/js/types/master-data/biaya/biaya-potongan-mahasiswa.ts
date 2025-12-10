import { TahunAkademik } from '@/types/kabaa/tahun-akademik';

export interface BiayaPotonganMahasiswa {
    id: number;
    kode_tahun: string;
    kode_sk: string;
    nama: string;
    catatan: string;
    default: boolean;
    bipot: boolean;
    batas_konfirmasi_bayar: number;
    batas_bayar_uts: number;
    batas_bayar_uts_nominal: number;
    batas_bayar_uas: number;
    batas_bayar_uas_nominal: number;
    status: boolean;
    prodi_id: number;
    program_id: number;
    tahun_akademik: TahunAkademik;
    created_by: number | null;
    updated_by: number | null;
}

export interface BiayaPotonganMahasiswaLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface DetailBipotMahasiswa {
    id: string;
    m_biaya_potongan_id: string;
    m_biaya_potongan_mahasiswa_id: string;
    tambahan_nama: string;
    jenis: string;
    prioritas?: number;
    jumlah?: number;
    nominal?: number;
    kali_sesi?: number;
    per_sesi?: number;
    mulai_sesi?: number;
    otomatis?: boolean;
    per_matakuliah?: boolean;
    konversi?: boolean;
    per_sks?: boolean;
    per_lab?: boolean;
    remedial?: boolean;
    praktek_kerja?: boolean;
    semester_pendek?: boolean;
    saat_id: string;
    grade_nilai?: boolean;
    grade_ipk: boolean;
    status_kelompok?: boolean;
    script: boolean;
    script_text: string;
    status_awal_id: string;
    status_mahasiswa_id: string;
    status_potongan_id: string;
    status_kelompok_id: string;
    status: boolean;
    grade_nilai_id: string;
    created_by: number;
    updated_by: number;
}

export type BipotFormData = {
    id: string;
    m_biaya_potongan_id: string;
    m_biaya_potongan_mahasiswa_id: string;
    tambahan_nama: string;
    jenis: string;
    prioritas: number;
    jumlah: number;
    nominal: number;
    kali_sesi: number;
    per_sesi: number;
    mulai_sesi: number;
    otomatis: boolean;
    per_matakuliah: boolean;
    konversi: boolean;
    per_sks: boolean;
    per_lab: boolean;
    remedial: boolean;
    praktek_kerja: boolean;
    semester_pendek: boolean;
    saat_id: string;
    grade_nilai: boolean;
    grade_ipk: boolean;
    status_kelompok: boolean;
    status?: boolean;
    script: boolean;
    script_text: string;
    status_awal_id: string[];
    status_mahasiswa_id: string[];
    status_potongan_id: string[];
    status_kelompok_id: string[];
    grade_nilai_id: string[];
    created_by?: string;
    updated_by?: string;
    // Field tambahan frontend (jika perlu)
    isUpdate?: boolean;
};

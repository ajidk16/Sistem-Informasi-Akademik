import { User } from '@/types/index';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { Khs } from '@/types/trx/khs';
import { PresensiMahasiswa } from '../prodi/presensi-mengajar-dosen';

// Tipe minimal-relasi untuk menyesuaikan data dari controller
export interface DosenMinimal {
    id: number;
    nama: string;
    gelar?: string | null;
}

export interface RuangMinimal {
    id?: number;
    kode?: string | null;
    nama?: string | null;
}

export interface JadwalMinimal {
    id?: number;
    hari?: string | null; // contoh: Senin, Selasa
    jam_mulai?: string | null; // contoh: 08:00
    jam_selesai?: string | null; // contoh: 10:00
    mulai?: string | null; // fallback penamaan
    selesai?: string | null; // fallback penamaan
    ruang?: string | null; // bisa string langsung
    ruang_kelas?: string | null; // fallback lain
    ruangObj?: RuangMinimal; // jika objek
    kelas?: string | null; // kode kelas
}

export interface MkMinimal {
    id?: number;
    kode?: string | null;
    nama?: string | null;
    sks?: number;
}

export interface Krs {
    id: number;
    uuid: string;
    khs_id: number;
    mahasiswa_id: number;
    jenis_presensi_id: string;
    tahun_akademik_id: string; // selaras dengan tipe pada KHS
    sp: number;

    jadwal_id: string;
    mk_id: number;
    mk_kode: string | null;
    mk_nama: string | null;
    sks: number;
    non_sks: number;

    dosen_id: number;
    prodi?: Prodi;
    program?: Program;
    bayar: number;

    tugas_1: number;
    tugas_2: number;
    tugas_3: number;
    tugas_4: number;
    tugas_5: number;

    presensi: number;
    jumlah_presensi: number;
    uts: number;
    uas: number;
    responsi: number;

    nilai_akhir: number;
    grade_nilai: string | null;
    bobot_nilai: number;

    nomor_sertifikat: string | null;
    cetak_sertifikat: number;
    status_krs_id: number;

    tinggi: number;
    transkrip_dikti: number;
    final: number;
    setara: number;
    mbkm: number;

    catatan: string | null;
    sedang_remedial: number;
    sedang_her: number;
    sah: number;
    koreksi: number;

    created_by?: number | null;
    updated_by?: number | null;
    created_at?: string;
    updated_at?: string;

    // relations
    mahasiswa?: Mahasiswa;
    khs?: Khs;
    dosen?: User | null;
    jadwal?: JadwalKuliah | null;
    mk?: MkMinimal | null;
    presensi_mahasiswa: PresensiMahasiswa;
}

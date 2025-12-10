import { Kelas } from '../baa/kelas';
import { TahunAkademik } from '../kabaa/tahun-akademik';
import { Mahasiswa } from '../mahasiswa/mahasiswa';
import { Matakuliah } from '../master-data/matakuliah/matakuliah';
import { Prodi } from '../master-data/prodi';
import { Program } from '../master-data/program';
import { Hari } from '../master-data/referensi/hari';
import { Ruang } from '../master-data/ruang';
import { JadwalKuliah } from './jadwal-kuliah';

export interface MengajarDosen {
    id: number;
    uuid: string;
    fakultas_id: string;
    tahun_akademik_id: string;
    kurikulum_id: string;
    prodi_id: string;
    program_id: string;
    kampus_id: string;
    kelas_id: string;
    lingkup_kelas_id: string;
    mode_kuliah_id: string;
    matakuliah_id: string;
    jenis_jadwal_id: string;
    ruang_id: string;
    dosen_id: string;
    hari_id: string;
    kapasitas: number;
    mk_kode: string;
    nama: string;
    jam_mulai: string;
    jam_selesai: string;
    tanggal_mulai: string;
    tanggal_selesai: string;
    sks: number;
    rencana_kehadiran: number;
    kehadiran: number;
    kehadiran_min: number;
    kehadiran_max: number;
    jumlah_mahasiswa: number;
    tanggal_uts_mulai: string;
    tanggal_uts_selesai: string;
    tanggal_uas_mulai: string;
    tanggal_uas_selesai: string;
    tugas_mandiri: number;
    tugas1: number;
    tugas2: number;
    tugas3: number;
    tugas4: number;
    tugas5: number;
    presensi: number;
    uts: number;
    uas: number;
    biaya_khusus: number;
    biaya: number;
    nama_biaya: string;
    final_dosen: number;
    ada_response: number;
    tampilkan_jadwal: number;
    final: number;
    remedial_her: number;
    nonaktif_jadwal: number;
    status: number;
    created_by: number;
    updated_by: number;
    tahun_akademik: TahunAkademik;
    tanggal: {
        from: string;
        to: string;
    };
    ruang: Ruang;
    dosen: {
        id: number;
        name: string;
        username: string;
        email: string;
        email_verified_at: string;
        status: number;
        created_at: string;
        updated_at: string;
        user_roles: Array<{
            id: number;
            name: string;
            guard_name: string;
            created_at: string;
            updated_at: string;
            pivot: {
                user_id: string;
                role_id: string;
            };
        }>;
    };
    matakuliah: Matakuliah;
    kelas: Kelas;
    program: Program;
    hari: Hari;
    prodi: Prodi;
}

export interface Dosen {
    id: number;
    name: string;
    username: string;
    email: string;
    email_verified_at: string;
    status: number;
    created_at: string;
    updated_at: string;
}

export interface JadwalMengajar {
    id: number;
    uuid: string;
    tahun_akademik_id: string;
    jadwal_kuliah_id: string;
    pertemuan: string;
    dosen_id: string;
    tanggal: string;
    jam_mulai: string;
    jam_selesai: string;
    hitung: number; // Atau bisa juga: boolean
    status_kelompok: boolean; // Atau bisa juga: boolean
    bentuk_kegiatan: string;
    catatan: string;
    token: string;
    qrcode: string;
    honor_dosen_id: number;
    sks_honor: number;
    tunjangan_sks: number;
    tunjangan_transport: number;
    tunjangan_tetap: number;
    status: number;
    deleted_at: string;
    created_by: number;
    updated_by: number;
    created_at: string;
    updated_at: string;
    dosen: Dosen;
    tahun_akademik: TahunAkademik;
    jadwal_kuliah: JadwalKuliah;
    presensi_mahasiswa: PresensiMahasiswa;
}

export interface PresensiMahasiswa {
    id: number;
    jadwal_kuliah_id: string;
    jadwal_mengajar_id: string;
    krs_id: string;
    mahasiswa_id: string;
    jenis_presensi_id: string;
    tanggal: string;
    jam: string;
    catatan: string;
    qrcode: string;
    nilai: string;
    created_by: string;
    jadwal_kuliah: JadwalKuliah;
    jadwal_mengajar: JadwalMengajar;
    mahasiswa: Mahasiswa;
    jenis_presensi: JenisPresensi;
}

export type InputPresensi = {
    tahun_akademik_id: string;
    jadwal_kuliah_id: string;
    dosen_id: string;
    pertemuan: string;
    tanggal: string;
    jam_mulai: string;
    jam_selesai: string;
    catatan: string;
    status_kelompok: boolean;
    bentuk_kegiatan: string;
};

export type JenisPresensi = {
    id: number;
    kode: string;
    nama: string;
    nilai: number;
    chr: string;
};
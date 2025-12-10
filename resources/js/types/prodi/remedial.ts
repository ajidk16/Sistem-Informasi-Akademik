import { User } from '..';
import { Kelas } from '../baa/kelas';
import { Matakuliah } from '../master-data/matakuliah/matakuliah';
import { Program } from '../master-data/program';
import { Prodi } from '../master-data/prodi';
import { Hari } from '../master-data/referensi/hari';
import { Ruang } from '../master-data/ruang';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';

export interface Remedial {
    id: number;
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
    presensi: number;
    ujian: number;
    jadwal_id: number;
    jumlah_mahasiswa_count:number;
    hari_id: string;
    kapasitas: number;
    final: number;
    mk_kode: string | null;
    nama: string | null;
  
    tanggal_mulai: string;
    tanggal_selesai: string;
   
    tanggal: {
        from: string;
        to: string;
    };
    details: {
        id: number;
        tanggal: string;
        jam_mulai: string;
        jam_selesai: string;
    }[];
    tahun_akademik: TahunAkademik;
    ruang: Ruang;
    dosen: User;
    matakuliah: Matakuliah;
    kelas: Kelas;
    program: Program;
    prodi: Prodi;
    hari: Hari;
}

export interface RemedialLink {
    url: string | null;
    label: string;
    active: boolean;
}
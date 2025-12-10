import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { TahunAkademik } from '../kabaa/tahun-akademik';

export interface Khs {
    id: number;
    mahasiswa_id: number;
    tahun_akademik_id: string;
    semester_id: string;
    ipk: number;
    sks_tempuh: number;
    sks_total: number;
    created_at: string;
    updated_at: string;
    mahasiswa?: Mahasiswa;
    status?: StatusMahasiswa;
    prodi?: Prodi;
    program?: Program;
    tahun_akademik: TahunAkademik;
}

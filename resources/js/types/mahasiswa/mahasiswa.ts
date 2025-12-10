import { Biodata } from '@/types/mahasiswa/biodata';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { User } from '..';
import { TahunAkademik } from '../kabaa/tahun-akademik';
import { BiayaPotongan } from '../master-data/biaya/biaya-potongan';
import { BiayaPotonganMahasiswa } from '../master-data/biaya/biaya-potongan-mahasiswa';
import { Kampus } from '../master-data/kampus';
import { BiayaStudi } from '../master-data/referensi/biaya-studi';
import { Rekening } from '../master-data/rekening';
import { PmbFormulir } from '../pmb/formulir-pmb';

export interface M_Card {
    id: string;
    nim: string;
    fakultas_id: number;
    cetak_kartu: number;
    terima: number;
    tanggal_cetak: string;
    tanggal_terima: string;
    created_by: number;
    mahasiswa: Mahasiswa;
}
export interface Mahasiswa {
    id: string;
    nim: string;
    uuid: string;
    mahasiswa_dikit_id: number;
    mahasiswa_reg_dikti_id: number;
    ip_id: number;
    user_id: number;
    nim_sementara: string;
    pmb_id: number;
    ipk: number;
    nisn: string;
    stt: string;
    nps: string;
    tahun_id: number;
    fakultas_id: number;
    bipot_id: number;
    status_awal_id: number;
    jalur_masuk_id: number;
    jenis_pembiayaan_id: number;
    status_mahasiswa_id: number;
    status_kelompok_id: number;
    program_id: number;
    prodi_id: number;
    kelas_id: number;
    penasihat_akademik: string;
    kurikulum_id: number;
    tahun_ganti_status: string;
    matri_id: number;
    kampus_id: number;
    foto: string;
    nama: string;
    nama_panggilan: string;
    program: Program;
    total_sks: string;
    prodi: Prodi;
    biodata: Biodata;
    status_awal: {
        id: number;
        nama: string;
        kode: string;
    };
    status_mahasiswa: {
        id: number;
        nama: string;
    };
    status_kelompok: {
        id: number;
        nama: string;
    };
    biodata_id: number;
    tahun_akademik: TahunAkademik;
    biodata_rekening: BiodataRekening;
    kampus: Kampus;
    card?: M_Card;
    biaya_studi: BiayaStudi;
    user: User;
}

export interface BiodataRekening {
    id: number;
    biodata_id: number;
    bank: string;
    nama_rekening: string;
    nomor_rekening: string;
    nomor_kip: string;
    nomor_ukt: string;
    nomor_disdik: string;
    created_by: number;
    updated_by: number;
    deleted_at: string | null;
}

export interface MahasiswaLink {
    url: string;
    label: string;
    active: boolean;
}

export interface TrxBipotMahasiswa {
    id: number;
    kampus_id: number;
    print: boolean;
    pmb_id: string;
    mahasiswa_id: string;
    tahun_id: string;
    bipot_detail_id: string;
    bipot_id: number;
    tambahan_nama: string;
    urut: number;
    trx_kode: string;
    jumlah: number;
    nominal: number;
    bayar: number;
    dispensasi: boolean;
    nomor_dispensasi: string;
    catatan: string;
    draf: boolean;
    bipot: BiayaPotongan;
    dibayar: number;
    sisa_bayar: number;
}

export interface DetailPembayaran {
    id: number;
    trx_pembayaran_id: number;
    bipot_mahasiswa_id: number;
    bipot_id: number;
    jumlah: number;
    tambahan_nama: string;
    catatan: string;
    status: number;
    deleted_at: string;
    created_at: string;
    updated_at: string;
    bipot_mahasiswa: BiayaPotonganMahasiswa;
}

export interface Pembayaran {
    id: number;
    no_trx: string;
    formulir_pmb_id: number;
    kampus_id: number;
    tahun_id: string;
    rekening_id: string;
    mahasiswa_id: string;
    pmb_id: number;
    file: string;
    tanggal: string;
    jumlah: number;
    status: string;
    keterangan: string;
    print: number;
    metode_pembayaran: string;
    deleted_at: string;
    created_at: string;
    updated_at: string;
    detail_pembayaran: DetailPembayaran;
    rekening: Rekening;
    pmb_formulir: PmbFormulir;
}

export interface PembayaranDetail {
    id: number;
    trx_pembayaran_id: number;
    bipot_mahasiswa_id: number;
    bipot_id: number;
    jumlah: number;
    tambahan_nama: string;
    catatan: string;
    status: number;
    deleted_at: string;
    created_at: string;
    updated_at: string;
    bipot_mahasiswa: BiayaPotonganMahasiswa;
    pembayaran: Pembayaran;
}

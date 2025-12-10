import { GelombangPmbDto } from '@/types/kapmb/gelombang';
import { Biodata } from '@/types/mahasiswa/biodata';
import { Jenjang } from '@/types/master-data/jenjang';
import { Prodi } from '@/types/master-data/prodi';
import { Sekolah } from '@/types/master-data/referensi/sekolah';

export interface FormulirPmb {
    id: number;
    nama: string;
    jumlah_pilihan: number;
    harga: string;
    usm: boolean;
    wawancara: boolean;
    prasyarat: boolean;
    syarat: SyaratJson;
    keterangan: string;
    jenjang_id: number;
    program_id: number;
    gelombang_id: number;
    status: boolean;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
    jenjang?: Jenjang;
    prodi?: Prodi;
    gelombang?: GelombangPmbDto;
    noaplikan?: string;
    nopmb?: string;
    jenis_pendaftar_id?: string;
    sekolah: Sekolah;
    biodata: Biodata;
    sumber_biaya_studi_id?: string;
    jenis_pembiayaan_id?: string;
    jalur_masuk_id?: string;
    pendidikan_terakhir_id?: string;
    prodi_id?: string;
    kelompok_id?: string;
    kampus_id?: string;
    biodata_id?: string;
}

export type SyaratJson = {
    kk: boolean;
    akta: boolean;
    foto: boolean;
    biaya: boolean;
    ijazah: boolean;
    materai: boolean;
    nilaiUAN: string | null;
    nilaiUAN_checked: boolean;
    identitas: boolean;
    [key: string]: boolean | string | null;
};

export interface FormulirPmbLink {
    url: string | null;
    label: string;
    active: boolean;
}

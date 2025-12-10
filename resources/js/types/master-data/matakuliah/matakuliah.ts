import { User } from "@/types";
import { JenisKurikulum } from "./jenis-kurikulum";
import { JenisMK } from "./jenis-mk";
import { Konsentrasi } from "./konsentrasi";
import { Kurikulum } from "./kurikulum";
import { MasterMK } from "./master-mk";
import { PilihanWajib } from "./pilihan-wajib";

export interface Matakuliah {
    id: number;
    // Basic Information
    master_mk_id: number;
    singkatan: string;
    // Foreign Keys - Relations
    kurikulum_id?: number;
    jenis_mk_id?: number;
    jenis_pilihan_id?: number;
    jenis_kurikulum_id?: number;
    konsentrasi_id?: number;
    penanggung_jawab_id?: number;

    // SKS Information
    sks_tatap_muka: number;
    sks_praktikum: number;
    sks_praktek_lapangan: number;
    sks_simulasi: number;
    sks_total: number;

    // Academic Information
    sesi: number;
    jumlah_tatap_muka: number;
    sks_tempuh: number;
    sks_minimal: number;
    ipk_minimal: number;

    // Boolean Fields
    punya_responsi: boolean;
    wajib: boolean;
    praktek_kerja: boolean;
    pengenalan_lapangan: boolean;
    komprehensif: boolean;
    kompetensi: boolean;
    non_sks: boolean;
    tugas_akhir: boolean;

    // Additional Information
    keterangan?: string;
    status: boolean;

    // Audit Fields
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;

    // Relationships (optional, loaded when needed)
    masterMk?: MasterMK;
    kurikulum?: Kurikulum;
    jenisMk?: JenisMK;
    jenisPilihan?: PilihanWajib
    jenisKurikulum?: JenisKurikulum
    konsentrasi?: Konsentrasi
    penanggung_jawab?: User
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
}

export interface MatakuliahLink {
    url: string | null;
    label: string;
    active: boolean;
}

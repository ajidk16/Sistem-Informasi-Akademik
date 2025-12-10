import { Rekening } from '../../master-data/rekening';

export interface BiayaPotongan {
    id: number;
    urutan: number;
    nama: string;
    m_rekening_id: number | null;
    jenis_transaksi: number; // 0 = Potongan, 1 = Biaya
    baris: number;
    tampilkan_detail: number; // 0 = No, 1 = Yes
    denda: number; // 0 = No, 1 = Yes
    jumlah_default: number;
    besar_default: number;
    potong_beasiswa: number; // 0 = No, 1 = Yes
    penambahan_bipot: number; // 0 = No, 1 = Yes
    status: number; // 0 = Tidak Aktif, 1 = Aktif
    keterangan: string | null;
    created_by: number | null;
    updated_by: number | null;
    created_at?: string;
    updated_at?: string;
    rekening?: Rekening; // Relation
}

export interface BiayaPotonganLink {
    url: string | null;
    label: string;
    active: boolean;
}

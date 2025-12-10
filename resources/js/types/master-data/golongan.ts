export interface Golongan {
    id: number;
    kode: string;
    kategori: string;
    pangkat: string;
    nama: string;
    tunjangan_fungsional: number;
    tunjangan_sks: number;
    tunjangan_transport: number;
    tunjangan_tetap: number;
    prodi_id: number | null;
    status: string;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface GolonganLink {
    url: string | null;
    label: string;
    active: boolean;
}

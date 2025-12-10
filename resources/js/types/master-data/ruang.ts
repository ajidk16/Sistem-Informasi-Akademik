export interface Ruang {
    id: number;
    kode: string;
    nama: string;
    kampus_id?: number | null;
    lantai?: number | null;
    untuk_kuliah?: boolean;
    kapasitas?: number;
    kapasitas_ujian?: number;
    jumlah_kolom_ujian?: number;
    prodi_id?: [] | null;
    usm?: boolean;
    rfid?: string | null;
    keterangan?: string | null;
    status: string;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface RuangLink {
    url: string | null;
    label: string;
    active: boolean;
}

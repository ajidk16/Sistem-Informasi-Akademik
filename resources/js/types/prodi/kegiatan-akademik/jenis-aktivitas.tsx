export interface JenisAktivitas {
    id: number;
    nama: string;
    kode: string;
    keterangan: string;
    non_akademik: number;
    mbkm: number;
    ta: number;
    status: number;
    created_by: number | null;
    updated_by: number;
    created_at: string;
    updated_at: string;
}

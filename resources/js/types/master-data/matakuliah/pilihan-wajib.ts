
export interface PilihanWajib {
    id: number;
    kode: string;
    nama: string;
    status_tugas_akhir: boolean;
    status: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface PilihanWajibLink {
    url: string | null;
    label: string;
    active: boolean;
}

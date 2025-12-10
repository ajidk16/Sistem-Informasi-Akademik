export interface JenisKurikulum {
    id: number;
    kode: string;
    prodi_id: number;
    nama: string;
    status: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface JenisKurikulumLink {
    url: string | null;
    label: string;
    active: boolean;
}

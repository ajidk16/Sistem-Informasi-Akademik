export interface JenisSekolah {
    id: number;
    kode: string;
    nama: string;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface JenisSekolahLink {
    url: string | null;
    label: string;
    active: boolean;
}

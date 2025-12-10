export interface JenisArsip {
    id: number;
    name: string;
    kode: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface JenisArsipLink {
    url: string | null;
    label: string;
    active: boolean;
}

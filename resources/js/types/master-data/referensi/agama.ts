export interface Agama {
    id: number;
    kode: string;
    nama: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface AgamaLink {
    url: string | null;
    label: string;
    active: boolean;
}

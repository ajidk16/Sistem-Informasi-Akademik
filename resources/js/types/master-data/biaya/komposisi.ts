export interface Komposisi {
    id: number;
    nama: string;
    keterangan: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface KomposisiLink {
    url: string | null;
    label: string;
    active: boolean;
}

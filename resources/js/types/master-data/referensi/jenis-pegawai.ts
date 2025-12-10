export interface JenisPegawai {
    id: number;
    nama: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface JenisPegawaiLink {
    url: string | null;
    label: string;
    active: boolean;
}

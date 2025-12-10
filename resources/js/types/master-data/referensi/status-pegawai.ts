export interface StatusPegawai {
    id: number;
    kode: string;
    nama: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface StatusPegawaiLink {
    url: string | null;
    label: string;
    active: boolean;
}

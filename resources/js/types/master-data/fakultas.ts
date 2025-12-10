export interface Fakultas {
    id: number;
    kode_fakultas: string;
    nama_fakultas: string;
    nama_institusi: string;
    pejabat_fakultas: string;
    nama_jabatan: string;
    status: 'aktif' | 'nonaktif';
    prodi?: {
        id: number;
        kode_prodi: string;
        nama_prodi: string;
        jenjang: string;
        format_nim: string;
        batas_studi: number;
        status: 'aktif' | 'nonaktif';
    }[];
    created_by: number | null;
    updated_by: number | null;
}

export interface FakultasLink {
    url: string | null;
    label: string;
    active: boolean;
}

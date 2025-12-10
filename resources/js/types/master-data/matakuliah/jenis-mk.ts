import { Prodi } from "../prodi";

export interface JenisMK {
    id: number;
    urutan: number;
    singkatan: string;
    nama: string;
    nama_inggris: string;
    prodi_id: number;
    status: boolean;
    prodi?: Prodi;
    created_at?: string;
    updated_at?: string;
}

export interface JenisMKLink {
    url: string | null;
    label: string;
    active: boolean;
}

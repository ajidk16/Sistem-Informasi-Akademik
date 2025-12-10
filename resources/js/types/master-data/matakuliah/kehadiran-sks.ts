import { Prodi } from "../prodi";

export interface KehadiranSKS {
    id: number;
    prodi_id: string;
    sks: number;
    kehadiran: number;
    semester_pendek: boolean;
    maksimum_absen: number;
    status: boolean;
    prodi?: Prodi;
    created_at?: string;
    updated_at?: string;
}

export interface KehadiranSKSLink {
    url: string | null;
    label: string;
    active: boolean;
}

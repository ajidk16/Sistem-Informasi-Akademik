import { Kelompok } from "../kelompok";
import { Prodi } from "../prodi";

export interface MaxSks {
    id: number;
    prodi_id: string;
    dari_ips: string;
    sampai_ips: string;
    semester_pendek: boolean;
    sks: string;
    kelompok_id: string;
    status: boolean;
    prodi?: Prodi;
    kelompok?: Kelompok;
    created_at?: string;
    updated_at?: string;
}

export interface MaxSksLink {
    url: string | null;
    label: string;
    active: boolean;
}

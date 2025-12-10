
export interface MasterMK {
    id: number;
    kode: string;
    nama: string;
    sks_tatapmuka: number;
    sks_praktek: number;
    sks_praktek_lapangan: number;
    sks_simulasi: number;
    total_sks: number;
    status: boolean;
    created_at?: number;
    updated_at?: number;
}

export interface MasterMKLink {
    url: string | null;
    label: string;
    active: boolean;
}

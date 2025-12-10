export interface Kelompok {
    id: number;
    kode: string;
    nama: string;
    status: string;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface KelompokLink {
    url: string | null;
    label: string;
    active: boolean;
}

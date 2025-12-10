
export interface Konsentrasi {
    id: number;
    kode: string;
    nama: string;
    keterangan: string;
    status: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface KonsentrasiLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Saat {
    id: number;
    nama: string;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface SaatLink {
    url: string | null;
    label: string;
    active: boolean;
}

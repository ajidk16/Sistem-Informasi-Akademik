export interface Kampus {
    id: number;
    kode: string;
    nama: string;
    alamat: string;
    kota: string;
    phone: string;
    fax: string;
    email: string;
    website: string;
    status: string;
    created_by?: number;
    updated_by?: number;
}

export interface KampusLink {
    url: string | null;
    label: string;
    active: boolean;
}

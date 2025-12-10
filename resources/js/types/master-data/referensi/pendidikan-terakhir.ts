export interface PendidikanTerakhir {
    id: number;
    kode: number;
    nama: string;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface PendidikanTerakhirLink {
    url: string | null;
    label: string;
    active: boolean;
}

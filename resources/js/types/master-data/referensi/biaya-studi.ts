export interface BiayaStudi {
    id: number;
    kode: string;
    nama: string;
    beasiswa: boolean;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface BiayaStudiLink {
    url: string | null;
    label: string;
    active: boolean;
}

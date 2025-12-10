export interface Beasiswa {
    id: number;
    grade_ipk: string;
    ipk_min: number;
    ipk_max: number;
    sks_min: number;
    keterangan: string;
    status: number;
    created_by: number | null;
    updated_by: number | null;
}

export interface BeasiswaLink {
    url: string | null;
    label: string;
    active: boolean;
}

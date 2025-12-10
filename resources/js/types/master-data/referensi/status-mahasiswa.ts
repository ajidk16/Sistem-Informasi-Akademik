export interface StatusMahasiswa {
    id: number;
    kode: string;
    kampus_id: string | null;
    nama: string;
    nilai: number;
    status_semester: boolean;
    keluar: boolean;
    status_kembali: boolean;
    def: boolean;
    lulus: boolean;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface StatusMahasiswaLink {
    url: string | null;
    label: string;
    active: boolean;
}

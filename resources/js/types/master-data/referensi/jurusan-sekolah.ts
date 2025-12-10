export interface JurusanSekolah {
    id: number;
    kode: string;
    nama: string;
    bidang_keahlian: string;
    program_studi: string;
    kompetensi: string;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface JurusanSekolahLink {
    url: string | null;
    label: string;
    active: boolean;
}

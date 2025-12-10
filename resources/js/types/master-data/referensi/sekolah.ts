export interface Sekolah {
    id: number;
    kode: string;
    nama: string;
    alamat_1: string;
    alamat_2: string;
    kota: string;
    provinsi: string;
    kode_pos: string;
    jenis_sekolah: string;

    telepon: string | null;
    email: string | null;
    website: string | null;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
}

export interface SekolahLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Wisuda {
    id: number;
    fakultas_id: number;
    tahun_akademik_id: string;
    sk_wisudawan: string;
    nama: string;
    keterangan: string;
    tanggal_mulai: string; // ISO date string
    tanggal_selesai: string; // ISO date string
    tanggal_wisuda: string; // ISO date string
    tanggal_mulai_koreksi: string;
    tanggal_selesai_koreksi: string;
    tanggal_mulai_serah: string;
    tanggal_selesai_serah: string;
    tanggal_terbit: string;
    file: string; // stored file path (disk)
    jumlah: number;
    no_universitas: string;
    no_fakultas: string;
    no_prodi: string;
    tahun_s1: string;
    tahun_d3: string;
    created_by: number;
    updated_by: number;
    created_at: string;
    updated_at: string;
}

export interface WisudaLink {
    url: string | null;
    label: string;
    active: boolean;
}

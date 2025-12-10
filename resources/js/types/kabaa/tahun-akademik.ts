export interface TahunAkademik {
    id: number;
    prodi_id: number;
    program_id: number;
    tahun: string;
    nama_tahun_akademik: string;
    waktu_krs_mulai: string;
    waktu_krs_selesai: string;
    krs_online_mulai: string;
    krs_online_selesai: string;
    waktu_ubah_krs_mulai: string;
    waktu_ubah_krs_selesai: string;
    waktu_kuliah_mulai: string;
    waktu_kuliah_selesai: string;
    waktu_bayar_mulai: string;
    waktu_bayar_selesai: string;
    waktu_uts_mulai: string;
    waktu_uts_selesai: string;
    waktu_uas_mulai: string;
    waktu_uas_selesai: string;
    set_cuti: string;
    tanggal_nilai: string;
    catatan: string | null;
    termasuk_semester_pendek: boolean;
    ada_bipot: boolean;
    ada_calon_mahasiswa: boolean;
    status: number; // Aktif? (1=Ya, 0=Tidak)
    created_by: number | null; // ID Pengguna yang membuat
    updated_by: number | null;
    created_at: string;
    updated_at: string;
}

export interface TahunAkademikLink {
    url: string | null;
    label: string;
    active: boolean;
}

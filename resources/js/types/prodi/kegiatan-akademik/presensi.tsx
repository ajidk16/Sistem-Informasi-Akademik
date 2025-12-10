export interface Presensi {
    id: string;
    nama: string;
    peserta_id: number;
    sebagai: string;
    hadir: boolean;
    nomor_sertifikat: string;
    cetak: string;
    tanggal_cetak: string;
    kegiatan: {
        id: number;
        nama: string;
        tanggal: string;
        kode_kegiatan: string;
        tahun_akademik: {
            id: number;
            nama: string;
            tahun: string;
        };
        file_2: string;
        jenis_aktivitas: {
            id: string;
            nama: string;
        };
    };
    status: boolean;
}

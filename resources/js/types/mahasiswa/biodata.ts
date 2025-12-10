import { JurusanSekolah } from '../master-data/referensi/jurusan-sekolah';
import { Sekolah } from '../master-data/referensi/sekolah';

export interface Biodata {
    id: number;
    nik?: string;
    nokk?: string;
    nama?: string;
    sim: string;
    npwp: string;
    kps: string;
    vaksinasi: string;
    nama_panggilan: string;
    status_pernikahan: string;
    email?: string;
    whatsapp?: string;
    tanggal_lahir?: string;
    agama_id?: number;
    jenis_kelamin?: string;
    berat_badan?: number;
    gol_darah?: string;
    ukuran_baju?: string;
    tinggi_badan?: number;
    status_sipil?: string;
    tempat_lahir?: string;
    negara_id?: number;
    alamat?: string;
    suku?: number;
    rw?: string;
    rt?: string;
    dusun?: string;
    kelurahan?: string;
    kode_pos?: string;
    kecamatan?: string;
    kode_wilayah?: string;
    kota?: string;
    provinsi?: string;
    ukuran_almamater?: string;
    created_by?: number;
    updated_by?: number;
}

export type InputBiodata = {
    nik?: string;
    nokk?: string;
    nokps?: string;
    id_vaksinasi?: string;
    sim?: string;
    npwp?: string;

    nama?: string;
    nama_panggilan?: string;
    kewarganegaraan?: string;
    jenis_kelamin?: string;
    agama_id?: number;
    status_sipil?: string;

    tempat_lahir?: string;
    tanggal_lahir?: string;

    alamat?: string;
    negara_id?: number;
    provinsi?: string;
    kota?: string;
    kecamatan?: string;
    kode_wilayah?: string;
    kelurahan?: string;
    dusun?: string;
    rt?: string;
    rw?: string;
    kode_pos?: string;

    telepon?: string;
    handphone?: string;
    whatsapp?: string;
    email?: string;

    suku?: number | string;
    ukuran_baju?: string;
    ukuran_almamater?: string;
    berat_badan?: number;
    tinggi_badan?: number;
    gol_darah?: string;
};

export interface BiodataLink {
    url: string;
    label: string;
    active: boolean;
}

export interface OrangTua {
    id: number;
    ayah_nama: string;
    ayah_nik: string;
    ayah_tempat_lahir: string;
    ayah_tanggal_lahir: string;
    ayah_agama_id: number;
    ayah_pendidikan_id: number;
    ayah_pekerjaan_id: number;
    ayah_penghasilan_id: number;
    ayah_status_hidup: number;

    ibu_nama: string;
    ibu_nik: string;
    ibu_tempat_lahir: string;
    ibu_tanggal_lahir: string;
    ibu_agama_id: number;
    ibu_pendidikan_id: number;
    ibu_pekerjaan_id: number;
    ibu_penghasilan_id: number;
    ibu_status_hidup: number;

    nomor_wa: string;
    telepon: string;
    handphone: string;
    email: string;

    alamat: string;
    rt: string;
    rw: string;
    kelurahan: string;
    kecamatan: string;
    kota: string;
    provinsi: string;
    negara: string;
    kode_pos: string;

    biodata_id: number;
    created_by: number;
    updated_by: number;
    created_at: string;
    updated_at: string;
}

export interface BiodataMenetap {
    id: number;
    jenis_tempat_tinggal_id: string;
    alat_transportasi_id: string;
    nomor_kendaraan: string;
    jarak_dari_kampus: string;
    alamat: string;
    rt: string;
    rw: string;
    kode_pos: string;
    negara: string;
    province_id: string;
    kota: string;
    kecamatan: string;
    kelurahan: string;
    biodata_id: number;
}

export interface BiodataKantor {
    id: number;
    name: string;
    alamat: string;
    rt: string;
    rw: string;
    province_id: string;
    kota_id: string;
    kecamatan_id: string;
    desa_id: string;
    kode_pos: string;
    negara_id: string;
    phone: string;
    biodata_id: string;
    status: number;
    created_at: string; // ISO datetime string
    updated_at: string; // ISO datetime string
}

export interface BiodataAsalSekolah {
    id: number;
    sekolah_id: number;
    jenis_sekolah: string;
    kode_jurusan: string;
    tahun_lulus: string;
    nisn: string;
    nilai_sekolah: number;
    nps: string;
    nomor_ijazah: string;
    biodata_id: number;
}

export interface DataPendidikan {
    biodata_id: string;
    sekolah_id: string;
    jurusan_sekolah_id: string;
    alamat_sekolah: string;
    nisn: string;
    no_ijazah: string;
    nilai_un: string;
    nilai_rapor: string;
    tahun_lulus: string;
    sekolah: Sekolah;
    jurusan_sekolah: JurusanSekolah;
}

export interface BiodataPekerjaan {
    id: number;
    nama_perusahaan: string;
    alamat_perusahaan: string;
    telepon_perusahaan: string;
    jabatan: string;
    biodata_id: number;
}
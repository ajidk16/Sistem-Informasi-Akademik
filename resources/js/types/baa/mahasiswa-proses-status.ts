import { Mahasiswa } from "@/types/mahasiswa/mahasiswa";
import { TahunAkademik } from "@/types/kabaa/tahun-akademik";
import { StatusMahasiswa } from "@/types/master-data/referensi/status-mahasiswa";

export interface MahasiswaProsesStatus {
    id: number;
  mahasiswa_id: string;
  status_mahasiswa_lama: string;
  status_mahasiswa_id: string;
  tahun_akademik_id: string;
  sk_tanggal: string;
  sk: string;
  perihal: string;
  no_ijazah: string;
  pejabat: string;
  jabatan: string;
  keterangan: string;
  mahasiswa: Mahasiswa;
  status_lama:StatusMahasiswa;
 status_baru: StatusMahasiswa;
  tahun_akademik: TahunAkademik;
}

export interface MahasiswaProsesStatusLink {
    url: string | null;
    label: string;
    active: boolean;
}
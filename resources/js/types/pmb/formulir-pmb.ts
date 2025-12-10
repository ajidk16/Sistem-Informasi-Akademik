import { Biodata } from '@/types/mahasiswa/biodata';
import { Prodi } from '@/types/master-data/prodi';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';

import { Program } from '@/types/master-data/program';
import { StatusAwalDto, StatusAwalProps } from '@/types/kapmb/setup-pmb/status-awal';
import { Kampus } from '../master-data/kampus';



export interface PmbFormulir {
    id: number;
  noaplikan: string;
  setup_pmb_formulir_id: number;
  nama: string;
  nopmb: string;
  jenis_pendaftar_id: number;
  sumber_biaya_studi_id: number;
  jenis_pembiayaan_id: number;
  pendidikan_terakhir_id: number;
  jalur_masuk_id: number;
  jenis_sekolah_id: number;
  sekolah_id: number;
  jurusan_sekolah_id: number;
  nisn: string;
  tahun_lulus: number;
  alamat_sekolah: string;
  kampus_id: number;
  prodi_id: number;
  program_id: number;
  // relasi
  pembayaranFormulir?: {
      id: number;
      noaplikan: string;
      setup_pmb_formulir_id: string;
      status: string;
      created_at: string;
      updated_at: string;
  };
  biodata : Biodata;
  prodi: Prodi;
  program: Program;
  status_awal: StatusAwalDto;
  //relasi
  sekolah?: {
      id: number;
      nama: string;
      alamat_1: string;
      kota: string;
      provinsi: string;
  };
kampus: Kampus;
mahasiswa: Mahasiswa;
  biodata_id: number;
  created_by: number;
  updated_by: number;
}

export interface PmbFormulirLink {
    url: string | null;
    label: string;
    active: boolean;
}

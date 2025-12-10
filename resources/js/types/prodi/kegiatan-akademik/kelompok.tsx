import { TahunAkademik } from "@/types/kabaa/tahun-akademik";
import { Kampus } from "@/types/master-data/kampus";
import { KegiatanResponse } from "./kegiatan";

export interface ProdiKelompok {
    id: number;
    name: string;
    kegiatan_id: string;
    kampus_id: string;
    tahun_id: string;
    nama: string;
    kapasitas_min: string;
    kapasitas_max: string;
    status: boolean;
    tahun: TahunAkademik;
    kampus: Kampus;
    kegiatan: KegiatanResponse;
}

export type InputProdiKelompok = {
    id: number;
    kegiatan_id: string;
    kampus_id: string;
    tahun_id: string;
    nama: string;
    kapasitas_min: string;
    kapasitas_max: string;
    status: boolean;
};

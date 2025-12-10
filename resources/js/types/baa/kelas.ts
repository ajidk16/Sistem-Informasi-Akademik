import { Program } from "../master-data/program";
import { Prodi } from "../master-data/prodi";
import { Kampus } from "../master-data/kampus";
import { TahunAkademik } from "../kabaa/tahun-akademik";

export interface Kelas {
    id: number;
    nama: string,
    program_id: number,
    prodi_id: number,
    kampus_id: number,
    tahun_id: number,
    kapasitas_max: number,
    kapasitas_min: number,
    status: boolean,
    created_by?: number;
    program? : Program;
    prodi? : Prodi;
    kampus? : Kampus;
    tahun_akademik? : TahunAkademik;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface KelasLink {
    url: string | null;
    label: string;
    active: boolean;
}

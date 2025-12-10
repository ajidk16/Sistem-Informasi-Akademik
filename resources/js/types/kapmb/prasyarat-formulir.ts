import { PageProps } from "..";

export interface PrasyaratFormulirProps extends PageProps {
    prasyarat: {
        data: PrasyaratFormulirDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}

export type InputPrasyaratFormulir = {
    id?: number | null;
    urutan: string;
    nama: string;
    status_ada_script: boolean;
    script: string;
    status: boolean;
    keterangan: string;
};

export interface PrasyaratFormulirDto {
    id: number;
    nama: string;
    keterangan: string;
    script: string;
    status: boolean;
    status_ada_script: boolean;
    urutan: string;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;
    created_by: number;
    updated_by: number;
}

export interface PrasyaratFormulirCreateDto {
    id?: number;
    nama: string;
    keterangan: string;
    script: string;
    status: number;
    status_ada_script: number;
    urutan: string;
}

import { PageProps } from "@/types";

export interface SumberInformasiProps extends PageProps {
    setupPmb: {
        data: SumberInformasiDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}

export type InputSumberInformasi = {
    id?: number;
    kode: string;
    nama: string;
    catatan: string;
    status: boolean;
};

export type SumberInformasiDto = {
    id: number;
    kode: string;
    nama: string;
    catatan: string;
    status: boolean;
    created_by: number | null;
    updated_by: number | null;
    deleted_at: string | null;
};
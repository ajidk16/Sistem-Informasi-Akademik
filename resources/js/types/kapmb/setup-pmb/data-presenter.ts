import { PageProps } from "@/types";

export interface IndexProps extends PageProps {
    presenters: {
        data: DataPresenterDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
    kampusList: {
        id: number;
        nama: string;
    }[];
}

export type InputData = {
    kode: string;
    nama: string;
    kampus_id: number;
    status: boolean;
};


export interface DataPresenterDto {
    id: number;
    kode: string;
    nama: string;
    status: boolean;
    kampus_id: number;
    created_by: number;
    updated_by: number;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;
    kampus: {
        id: number;
        nama: string;
        alamat: string;
        kota: string;
    };
}
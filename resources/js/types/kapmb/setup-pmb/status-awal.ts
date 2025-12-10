import { PageProps } from '@/types';

export interface StatusAwalProps extends PageProps {
    statusAwal: {
        data: StatusAwalDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}

export interface StatusAwalDto {
    id: number;
    kode: string;
    nama: string;
    catatan: string | null;
    status: boolean;
    created_at: string | null;
    updated_at: string | null;
    created_by: number | null;
    updated_by: number | null;
    deleted_at: string | null;
}

import { PageProps } from '..';

export interface PmbGradeProps extends PageProps {
    grades: {
        data: PmbGradeDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}
export interface PmbGradeDto {
    id: number;
    kode: string;
    grade: string;
    nilai_ujian_minimum: number;
    nilai_ujian_maximum: number;
    catatan: string;
    status: boolean;
    created_at: string | null;
    updated_at: string | null;
    created_by: number | null;
    updated_by: number | null;
    deleted_at: string | null;
}

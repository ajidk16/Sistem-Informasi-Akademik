import { Kampus } from '@/types/master-data/kampus';

export interface Rekening {
    id: number;
    nama_rekening: string;
    nomor_rekening: string;
    kode: string;
    bank: string;
    cabang?: string | null;
    kampus_id?: number | null;
    status: 'aktif' | 'nonaktif';
    created_by?: number | null;
    updated_by?: number | null;
    kampus: Kampus; // Relation

}

export interface RekeningLink {
    url: string | null;
    label: string;
    active: boolean;
}

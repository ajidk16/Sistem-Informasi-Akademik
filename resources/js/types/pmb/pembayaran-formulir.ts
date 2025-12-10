import { Jenjang } from '@/types/master-data/jenjang';
import { Prodi } from '@/types/master-data/prodi';
import { GelombangPmbDto } from '@/types/kapmb/gelombang';
import { SyaratJson } from '@/types/kapmb/setup-pmb/formulir-pmb';

export interface PembayaranFormulir {
    id: number;
    nama: string;
    jumlah_pilihan: number;
    harga: string;
    usm: boolean;
    wawancara: boolean;
    prasyarat: boolean;
    syarat: SyaratJson;
    keterangan: string;
    jenjang_id: number;
    program_id: number;
    gelombang_id: number;
    status: boolean;
    created_by?: number;
    updated_by?: number;
    created_at?: string;
    updated_at?: string;

    // relasi (jika dimuat)
    jenjang?: Jenjang;
    prodi?: Prodi;
    gelombang?: GelombangPmbDto;

    // hasil withCount dari relasi formulir
    jumlah_terjual: number;
}

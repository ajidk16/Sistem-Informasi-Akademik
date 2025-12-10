export interface PosisiPegawai {
    id: number;
    kode: string;
    nama: string;
    def: 'N' | 'Y';
    honor_mengajar: 'N' | 'Y';
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface PosisiPegawaiLink {
    url: string | null;
    label: string;
    active: boolean;
}

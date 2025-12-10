export interface Nilai {
    id: number ;
    nilai: string;
    bobot: string;
    lulus: boolean;
    nilai_min: string;
    nilai_max: string;
    hitung_ipk: boolean;
    remedial: boolean;
    keterangan: string;
    status: boolean;
}

export interface NilaiLink {
    url: string | null;
    label: string;
    active: boolean;
}

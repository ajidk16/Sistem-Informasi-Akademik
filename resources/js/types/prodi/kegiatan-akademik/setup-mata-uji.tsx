export interface SetupMataUji {
    id: string;
    kode: string;
    nama: string;
    kegiatan_id: string;
    isi_materi: string;
    keterangan: string;
    kampus_id: string;
    status: boolean;
}

export type InputSetupMataUji = {
    kode: string;
    nama: string;
    kegiatan_id: string;
    isi_materi: string;
    keterangan: string;
    kampus_id: string;
    status: boolean;
};

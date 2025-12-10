import { Prodi } from "../prodi";
import { Kurikulum } from "./kurikulum";

export interface PaketMatekuliah {
    id: number ;
    prodi_id: string;
    kurikulum_id: string;
    name: string;
    deskripsi: string;
    status: boolean;
    prodi?: Prodi;
    kurikulum?: Kurikulum
  
}

export interface PaketMatekuliahLink {
    url: string | null;
    label: string;
    active: boolean;
}

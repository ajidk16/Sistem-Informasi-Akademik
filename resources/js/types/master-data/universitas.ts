export interface UniversitasFormData {
  kode_universitas: string;
  kode_perguruan_tinggi: string;
  name: string;
  yayasan: string;
  tanggal_berdiri: string;
  alamat: string;
  kota: string;
  kode_pos: string;
  phone: string;
  fax: string;
  email: string;
  website: string;
  no_akta: string;
  tanggal_akta: string;
  no_pengesahan: string;
  tanggal_pengesahan: string;
  logo: File | null;
  status: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface UniversitasLink {
    url: string | null;
    label: string;
    active: boolean;
}

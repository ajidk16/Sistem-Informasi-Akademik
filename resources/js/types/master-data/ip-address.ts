export interface IpAddress {
    id: number;
    kode: string;
    ip_address: string;
    keterangan: string;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface IpAddressLink {
    url: string | null;
    label: string;
    active: boolean;
}

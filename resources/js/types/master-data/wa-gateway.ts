export interface WaGateway {
    id: number;
    url: string;
    id_device: string;
    token: string;
    phone: string;
    footer: string;
    status: 'aktif' | 'nonaktif';
    konfirmasi_wa: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface WaGatewayLink {
    url: string | null;
    label: string;
    active: boolean;
}

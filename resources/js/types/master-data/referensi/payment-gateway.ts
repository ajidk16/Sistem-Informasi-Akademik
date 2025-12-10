export interface PaymentGateway {
    id: number;
    name: string;
    kode: string;
    type: string;
    url: string;
    merchant_id: string;
    server_key: string;
    client_key: string;
    keterangan: string;
    kampus_id: number;
    status: 'aktif' | 'nonaktif';
    created_by: number | null;
    updated_by: number | null;
}

export interface PaymentGatewayLink {
    url: string | null;
    label: string;
    active: boolean;
}

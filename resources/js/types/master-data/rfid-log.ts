export interface RfidLog {
    id: number;
    card_id: string;
    mac_address: string;
    ip_address: string;
    created_at: string
}

export interface RfidLogLink {
    url: string | null;
    label: string;
    active: boolean;
}

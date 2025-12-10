export interface ConfigAkun {
    id: number;
    fakultas_id: string;
    username: string;
    password: string;
    url: string;
    port: string;
    live: boolean;

    created_by: number | null;
    updated_by: number | null;
}

export interface ConfigAkunLink {
    url: string | null;
    label: string;
    active: boolean;
}

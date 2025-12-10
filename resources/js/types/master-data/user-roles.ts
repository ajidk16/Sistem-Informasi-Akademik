import { Role } from "./roles";

export interface UserRole {
    id: number;
    name: string;
    user_id: number;
    role_id: number;
    role?: Role[];
}

export interface UserProdi {
    id: number;

    user_id: number;
    prodi_id: number;
}
export interface UserKampus {
    id: number;

    user_id: number;
    kampus_id: number;
}
export interface UserFakultas {
    id: number;
    user_id: number;
    fakultas_id: number;
}



export interface RoleLink {
    url: string | null;
    label: string;
    active: boolean;
}

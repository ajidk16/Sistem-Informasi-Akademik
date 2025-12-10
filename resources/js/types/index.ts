import { Config } from 'ziggy-js';
import { Role } from './master-data/roles';
import { UserRole } from './master-data/user-roles';
import { UserProdi } from './master-data/user-roles';
import { UserKampus } from './master-data/user-roles';
import { UserFakultas } from './master-data/user-roles';

export interface Auth {
    user: User;
    roles: Role[];
    userRole: UserRole[];
}
export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    email_verified_at?: string;
    status?: number;
    avatar?: string;
    roles: Role[];
    user_roles: UserRole[];
    user_prodi: UserProdi[];
    user_kampus: UserKampus[];
    user_fakultas: UserFakultas[];
    role_name?: string;
}

export interface Activity {
    id: number;
    log_name: string;
    description: string;
    subject_type: string;
    subject_id: number | null;
    causer_type: string | null;
    causer_id: number | null;
    properties: any; // or Record<string, any> if you want stricter typing
    created_at: string;
    [key: string]: any; // for any additional fields
}
export interface ActivityLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface UserLink {
    url: string | null;
    label: string;
    active: boolean;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User;
        permissions: Record<string, boolean>;
        super: boolean;
        roles: Role[];
        userRole: UserRole[];
    };
    ziggy: Config & { location: string };
};

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

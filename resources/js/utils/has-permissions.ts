import { PageProps } from '@/types';
import { usePage } from '@inertiajs/react';

export function useHasAnyPermission(permissions: string[]): boolean {
    const { auth } = usePage<PageProps>().props;
    if (!auth || !auth.permissions) return false;
    // auth.permissions: Record<string, boolean>
    return permissions.some((perm) => Boolean(auth.permissions[perm]));
}

// Untuk kebutuhan sidebar: return map permission
export function usePermissionsMap(permissions: string[]): Record<string, boolean> {
    const { auth } = usePage<PageProps>().props;
    const result: Record<string, boolean> = {};
    if (!auth || !auth.permissions) return result;
    permissions.forEach((perm) => {
        result[perm] = Boolean(auth.permissions[perm]);
    });
    return result;
}

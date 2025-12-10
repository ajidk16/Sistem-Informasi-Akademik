// Helper untuk mapping data paginasi agar sesuai PaginationData
import { LinkPagination } from '@/components/ui/pagination';

export interface PaginationData<T = unknown> {
  data: T[];
  links: LinkPagination[];
  current_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
  last_page: number;
}

export function mapPaginationData<T = unknown>(raw: unknown): PaginationData<T> {
  const rawData = raw as Record<string, unknown>;
  return {
    ...rawData,
    total: (rawData.total as number) ?? (rawData.data as T[])?.length ?? 0,
    from: (rawData.from as number) ?? ((rawData.data as T[])?.length > 0 ? 1 : 0),
    to: (rawData.to as number) ?? (rawData.data as T[])?.length ?? 0,
    last_page: (rawData.last_page as number) ?? 1,
    data: (rawData.data as T[]) ?? [],
    links: ((rawData.links as unknown[]) ?? []).map((link: unknown) => ({
      url: (link as { url: string | null }).url,
      label: (link as { label: string }).label,
      active: (link as { active: boolean }).active
    })) as LinkPagination[],
    current_page: (rawData.current_page as number) ?? 1,
    per_page: (rawData.per_page as number) ?? (rawData.data as T[])?.length ?? 0,
  };
}

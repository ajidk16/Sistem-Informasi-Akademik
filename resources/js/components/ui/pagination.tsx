import { Link } from '@inertiajs/react';

export interface LinkPagination {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: LinkPagination[]
}

// Fungsi untuk membuat pagination compact (1,2,3,...,n)
function compactLinks(links: LinkPagination[]) {
    // Ambil hanya link angka (bukan Previous/Next)
    const pageLinks = links.filter(l =>
        !l.label.includes('Previous') &&
        !l.label.includes('Next') &&
        !l.label.includes('&laquo;') &&
        !l.label.includes('&raquo;') &&
        !l.label.includes('‹') &&
        !l.label.includes('›') &&
        !l.label.includes('pagination.previous') &&
        !l.label.includes('pagination.next') &&
        !l.label.includes('previous') &&
        !l.label.includes('next')
    );

    const total = pageLinks.length;
    const activeIndex = pageLinks.findIndex(l => l.active);
    const result: (LinkPagination | { ellipsis: true; key: string })[] = [];

    if (total <= 7) {
        // Jika total halaman <= 7, tampilkan semua
        return pageLinks;
    }

    // Selalu tampilkan halaman pertama
    result.push(pageLinks[0]);

    // Logic untuk ellipsis
    if (activeIndex <= 3) {
        // Jika active di awal: 1, 2, 3, 4, ..., last
        for (let i = 1; i <= Math.min(4, total - 2); i++) {
            result.push(pageLinks[i]);
        }
        if (total > 5) {
            result.push({ ellipsis: true, key: 'end-ellipsis' });
        }
    } else if (activeIndex >= total - 4) {
        // Jika active di akhir: 1, ..., n-3, n-2, n-1, n
        result.push({ ellipsis: true, key: 'start-ellipsis' });
        for (let i = Math.max(total - 4, 1); i < total - 1; i++) {
            result.push(pageLinks[i]);
        }
    } else {
        // Jika active di tengah: 1, ..., active-1, active, active+1, ..., last
        result.push({ ellipsis: true, key: 'start-ellipsis' });
        for (let i = activeIndex - 1; i <= activeIndex + 1; i++) {
            result.push(pageLinks[i]);
        }
        result.push({ ellipsis: true, key: 'end-ellipsis' });
    }

    // Selalu tampilkan halaman terakhir jika > 1
    if (total > 1) {
        result.push(pageLinks[total - 1]);
    }

    return result;
}

export default function Pagination({ links } : PaginationProps) {
    const style = 'p-2 text-sm border rounded-md bg-white text-gray-500 hover:bg-gray-100 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-900 dark:border-gray-900'

    // Ambil Previous dan Next - handle berbagai format label
    const prev = links.find(l =>
        l.label.includes('Previous') ||
        l.label.includes('&laquo;') ||
        l.label.includes('‹') ||
        l.label === '« Previous' ||
        l.label.includes('pagination.previous') ||
        l.label.includes('previous')
    );

    const next = links.find(l =>
        l.label.includes('Next') ||
        l.label.includes('&raquo;') ||
        l.label.includes('›') ||
        l.label === 'Next »' ||
        l.label.includes('pagination.next') ||
        l.label.includes('next')
    );

    // Ambil nomor halaman (filter yang bukan Previous/Next)
    const compact = compactLinks(links);

    return (
        <div className="justify-end flex items-center gap-1">
            {prev && prev.url && (
                <Link className={style} href={prev.url} aria-label="Previous">
                    Previous
                </Link>
            )}

            {compact.map((item, i) => {
                if ('ellipsis' in item) {
                    return <span key={item.key} className="px-2 text-gray-400">...</span>;
                }
                return (
                    <Link
                        key={i}
                        className={`px-3 py-1.5 text-sm border rounded-md dark:border-gray-900 ${
                            item.active
                                ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600 hover:text-white dark:bg-blue-600 dark:hover:bg-blue-700'
                                : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-900'
                        }`}
                        href={item.url!}
                        aria-current={item.active ? 'page' : undefined}
                    >
                        {item.label}
                    </Link>
                );
            })}

            {next && next.url && (
                <Link className={style} href={next.url} aria-label="Next">
                    Next
                </Link>
            )}
        </div>
    )
}

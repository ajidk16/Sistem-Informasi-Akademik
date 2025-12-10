import { debounce } from 'lodash';
import { useCallback, useState } from 'react';

interface SearchOption {
    value: string;
    label: string;
}

interface UseAsyncSearchProps {
    endpoint: string;
    initialOptions?: SearchOption[];
    searchKey?: string;
    delay?: number;
}

export function useAsyncSearch({ endpoint, initialOptions = [], searchKey = 'q', delay = 300 }: UseAsyncSearchProps) {
    const [options, setOptions] = useState<SearchOption[]>(initialOptions);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(1);

    const searchData = useCallback(
        debounce(async (query: string, resetPage = true) => {
            setLoading(true);
            const currentPage = resetPage ? 1 : page;

            try {
                const response = await fetch(`${endpoint}?${searchKey}=${query}&page=${currentPage}`);
                const result = await response.json();

                if (resetPage) {
                    setOptions(result.data);
                    setPage(1);
                } else {
                    setOptions((prev) => [...prev, ...result.data]);
                }

                setHasMore(result.has_more);
                if (!resetPage) setPage((prev) => prev + 1);
            } catch (error) {
                console.error('Search error:', error);
            } finally {
                setLoading(false);
            }
        }, delay),
        [endpoint, searchKey, delay, page],
    );

    const loadMore = useCallback(() => {
        if (hasMore && !loading) {
            searchData('', false);
        }
    }, [hasMore, loading, searchData]);

    const search = useCallback(
        (query: string) => {
            searchData(query, true);
        },
        [searchData],
    );

    return { options, loading, hasMore, search, loadMore };
}

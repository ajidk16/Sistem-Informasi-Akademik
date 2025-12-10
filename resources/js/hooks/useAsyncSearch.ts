import { useState, useEffect, useCallback, useRef } from 'react';

interface SearchOption {
    value: string;
    label: string;
}

interface UseAsyncSearchProps {
    endpoint: string;
    initialOptions?: SearchOption[];
    searchKey?: string;
    delay?: number;
    perPage?: number;
}

interface ApiResponse {
    data: Array<{
        id: number;
        nama: string;
        kode?: string;
    }>;
    has_more?: boolean;
    total?: number;
    current_page?: number;
}

export function useAsyncSearch({
    endpoint,
    initialOptions = [],
    searchKey = 'q',
    delay = 300,
    perPage = 50
}: UseAsyncSearchProps) {
    const [options, setOptions] = useState<SearchOption[]>(initialOptions);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [currentQuery, setCurrentQuery] = useState('');
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const pageRef = useRef(1);
    const isInitializedRef = useRef(false);

    const fetchData = useCallback(async (query: string, page: number, resetData = false) => {
        setLoading(true);

        try {
            const params = new URLSearchParams({
                [searchKey]: query,
                page: page.toString(),
                per_page: perPage.toString()
            });

            const response = await fetch(`${endpoint}?${params}`);
            const result: ApiResponse = await response.json();

            // Transform API response to options format
            const newOptions = result.data.map(item => ({
                value: item.id.toString(),
                label: item.nama
            }));

            if (resetData) {
                setOptions(newOptions);
                pageRef.current = 2;
            } else {
                setOptions(prev => [...prev, ...newOptions]);
                pageRef.current = page + 1;
            }

            setHasMore(result.has_more ?? false);
            setCurrentQuery(query);
        } catch (error) {
            console.error('Search error:', error);
            if (resetData) {
                setOptions([]);
            }
        } finally {
            setLoading(false);
        }
    }, [endpoint, searchKey, perPage]);

    const search = useCallback((query: string) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            pageRef.current = 1;
            fetchData(query, 1, true);
        }, delay);
    }, [fetchData, delay]);

    const loadMore = useCallback(() => {
        if (hasMore && !loading && currentQuery !== undefined) {
            fetchData(currentQuery, pageRef.current, false);
        }
    }, [hasMore, loading, currentQuery, fetchData]);

    // Load initial data on mount only once
    useEffect(() => {
        if (!isInitializedRef.current && initialOptions.length === 0) {
            isInitializedRef.current = true;
            fetchData('', 1, true);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return { options, loading, hasMore, search, loadMore };
}

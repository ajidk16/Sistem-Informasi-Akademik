"use client";

import { debounce } from "lodash";
import { useCallback, useMemo, useRef, useState } from "react";

export interface SearchOption {
  value: string;
  label: string;
}

export interface UseAsyncSearchProps {
  endpoint: string;
  initialOptions?: SearchOption[];
  searchKey?: string; // default: 'q'
  delay?: number; // default: 300
  pageParam?: string; // default: 'page'
  extraParams?: Record<string, string | number>; // parameter tambahan untuk dependency
}

type ApiShape = {
  data: SearchOption[];
  has_more?: boolean;
};

export function useAsyncSearch({
  endpoint,
  initialOptions = [],
  searchKey = "q",
  delay = 300,
  pageParam = "page",
  extraParams,
}: UseAsyncSearchProps) {
  const [options, setOptions] = useState<SearchOption[]>(initialOptions);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // simpan state non-render
  const pageRef = useRef(1);
  const lastQueryRef = useRef<string>("");
  
  // Store extraParams in ref to prevent recreation of doFetch
  const extraParamsRef = useRef(extraParams);
  extraParamsRef.current = extraParams;

  const doFetch = useCallback(
    async (query: string, reset: boolean) => {
      setLoading(true);
      try {
        const page = reset ? 1 : pageRef.current;

        // Build URL properly - handle both absolute and relative endpoints
        let url: URL;
        if (endpoint.startsWith("http")) {
          url = new URL(endpoint);
        } else {
          const baseUrl =
            process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
          url = new URL(endpoint, baseUrl);
        }

        url.searchParams.set(searchKey, query);
        url.searchParams.set(pageParam, String(page));
        
        // Tambahkan parameter dependency jika ada
        if (extraParamsRef.current) {
          Object.entries(extraParamsRef.current).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
              url.searchParams.set(key, String(value));
            }
          });
        }

        const res = await fetch(url.toString());

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const json: ApiShape = await res.json();

        if (reset) {
          setOptions(json.data ?? []);
          pageRef.current = 2; // halaman berikutnya
          lastQueryRef.current = query;
        } else {
          setOptions((prev) => [...prev, ...(json.data ?? [])]);
          pageRef.current = pageRef.current + 1;
        }

        setHasMore(Boolean(json.has_more));
      } catch (e) {
        console.error("Search error:", e);
        if (reset) setOptions([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [endpoint, pageParam, searchKey]
  );

  // memoized debounced caller (tidak tergantung pageRef agar tidak recreate)
  const debounced = useMemo(
    () =>
      debounce((q: string) => {
        console.log("Debounced search triggered:", q); // Debug log
        doFetch(q, true);
      }, delay),
    [doFetch, delay]
  );

  const search = useCallback(
    (query: string) => {
      console.log("Search called with query:", query); // Debug log
      // Cancel previous debounced calls if new search comes in
      debounced.cancel();
      // Reset state immediately for new search
      setOptions([]);
      setHasMore(true);
      // Fire debounced fetch (reset)
      debounced(query);
    },
    [debounced]
  );

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      doFetch(lastQueryRef.current, false);
    }
  }, [doFetch, hasMore, loading]);

  return { options, loading, hasMore, search, loadMore };
}

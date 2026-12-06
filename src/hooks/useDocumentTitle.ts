import { useEffect } from 'react';
import { site } from '../data/site';

/** Sets the tab title to "Page – Gargi Joshi". */
export function useDocumentTitle(page: string) {
  useEffect(() => {
    document.title = `${page} – ${site.name}`;
  }, [page]);
}

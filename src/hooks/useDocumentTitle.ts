import { useEffect } from 'react';

const BASE_TITLE = 'Grieken en Romeinen';

export const useDocumentTitle = (title?: string): void => {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE_TITLE}` : BASE_TITLE;
  }, [title]);
};

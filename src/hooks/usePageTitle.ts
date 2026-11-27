import { useEffect } from 'react';

export const usePageTitle = (title: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `Luis Carlos Calderón | ${title}` : 'Luis Carlos Calderón';

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
};

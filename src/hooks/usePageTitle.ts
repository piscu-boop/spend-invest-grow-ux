import { useEffect } from "react";

/** Cambia el título de la pestaña mientras la página está montada. */
export function usePageTitle(title: string): void {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => { document.title = previous; };
  }, [title]);
}

import { useEffect } from "react";

/** El de index.html. No se lee del documento: cada página de Careers trae el suyo. */
const DEFAULT_TITLE = "UX Capital — El estándar para invertir comprando";

/** Cambia el título de la pestaña mientras la página está montada. */
export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = title;
    return () => { document.title = DEFAULT_TITLE; };
  }, [title]);
}

# Careers: recepción de postulaciones

Cada postulación de `uxcapital.la/careers` hace tres cosas:

1. Agrega una fila en la planilla **Postulaciones UX Capital**, con una columna
   Estado (Nuevo, En revisión, Entrevista…) y otra de Notas para el seguimiento.
2. Guarda el CV en una carpeta privada de Drive y deja el link en la fila.
3. Manda un mail a `AVISAR_A` con el CV adjunto. Al responderlo, le escribís
   directo a la persona.

Podés agregar columnas al final, ordenar y filtrar. No muevas ni borres las
columnas originales: el script escribe por posición.

Para verla en Excel: Archivo → Descargar → Microsoft Excel.

## Instalación (una sola vez)

Ya está hecha (29/12/2026), en la cuenta de Google de UX Capital, con el nombre
**UX Capital Careers**. Estos pasos sirven para mudarla o rehacerla.

Usá una cuenta de Google de la empresa: la planilla y los CVs quedan en su Drive.

1. En [script.google.com](https://script.google.com), **Proyecto nuevo**. Pegá
   el contenido de `Code.gs` y revisá el mail de `AVISAR_A`.
2. Elegí la función `configurar`, tocá **Ejecutar** y aceptá los permisos. El
   registro muestra los links de la planilla y de la carpeta.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como:
   **Yo**. Quién tiene acceso: **Cualquier usuario**.
4. Copiá la URL (termina en `/exec`) en `CAREERS_SCRIPT_URL`, en
   `src/lib/careersApi.ts`.

Si después cambia `Code.gs`: pegalo de nuevo y publicá una versión nueva desde
**Administrar implementaciones → editar**. Así la URL no cambia.

## Agregar, editar o cerrar un puesto

Todo está en `src/data/jobs.ts`. Cada puesto tiene su link para compartir:
`uxcapital.la/careers/<slug>`. Para cerrarlo, borralo de la lista.

## Seguridad

- **CVs:** el script comprueba que el archivo sea un PDF, no que sea inofensivo.
  Abrilos con la vista previa de Drive, sin descargarlos.
- **Planilla:** descargala como Excel, no como CSV. En CSV se pierde la marca que
  impide que un texto como `=1+1` se ejecute como fórmula.
- **Topes:** 60 postulaciones por hora y 200 por día (`MAX_POR_HORA` y
  `MAX_POR_DIA`). Pasado el tope, el formulario pide escribir por mail.

## Datos personales

La planilla y la carpeta tienen datos personales (Ley 25.326): compartilas solo
con quienes evalúan. Si alguien pide que lo borren, hay que eliminar la fila, el
PDF de la carpeta y el mail de aviso.

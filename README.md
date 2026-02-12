# Bajo las Estrellas — Cine al aire libre (San Juan)

Landing one-page para el mini-cine familiar. Next.js (App Router), Tailwind, cartelera y promos desde Google Sheets, chatbot CineBot, panel admin con Supabase. El formulario de contacto y las sugerencias del chatbot se guardan directamente en la hoja Contacto del mismo spreadsheet.

## Desarrollo

```bash
npm install
cp .env.example .env.local
# Editar .env.local con tus claves
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Ver `.env.example`. Necesitás:

- **Supabase**: URL y anon key para auth del panel `/admin` y (opcional) tabla `feedback`.
- **Google Sheets**: ID del spreadsheet (SkyCinemaSheets) y credenciales de service account (JSON como string en `GOOGLE_SERVICE_ACCOUNT_KEY`). La cuenta de servicio debe tener **acceso de edición** al documento para que el formulario de contacto y el chatbot escriban en la hoja Contacto.

## Supabase: tabla Feedback

Para que el panel `/admin` muestre las consultas y sugerencias, creá en el SQL Editor de Supabase:

```sql
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  nombre text not null,
  email text,
  tipo text not null,
  mensaje text not null,
  origen text
);

alter table public.feedback enable row level security;

create policy "Admin can read feedback"
  on public.feedback for select
  to authenticated
  using (true);

create policy "Service can insert feedback"
  on public.feedback for insert
  to anon
  with check (true);
```

Creá un usuario (Auth > Users) para entrar en `/admin/login`.

## Google Sheets (SkyCinemaSheets)

El spreadsheet debe tener tres hojas:

- **Pelis**: columnas A–F = `Pelicula`, `Fecha`, `Hora`, `Precio`, `ImagenURL`, `Estado` (Disponible/Agotado). Primera fila = encabezados.
- **Combos**: columnas A–D = `NombreCombo`, `Descripcion`, `Precio`, `PdfLink`. Primera fila = encabezados.
- **Contacto**: columnas A–D = `Nombre`, `Email`, `Tipo`, `Mensaje`. El formulario de la web y las sugerencias del chatbot agregan filas aquí.

Compartí el documento con el email del service account (del JSON de `GOOGLE_SERVICE_ACCOUNT_KEY`) y dale **acceso de edición** para que se puedan escribir las filas de contacto.

## Deploy (Vercel)

Conectá el repo a Vercel y configurá las mismas variables de entorno en el dashboard.

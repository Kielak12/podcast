
# Podcast Weekend – wersja dynamiczna (Cloudflare Pages + D1)

## Co jest w środku
- `/functions/api/posts` – API artykułów (GET lista, POST dodanie)
- `/functions/api/posts/[id]` – API pojedynczego wpisu (GET)
- `/functions/api/login` – prosta weryfikacja Basic Auth
- `admin.html` – panel admina (dodawanie: obraz, tytuł, nagłówek, treść)
- `blog.html` / `index.html` – listing kart (okienek) artykułów
- `post.html` – widok wpisu
- `schema.sql` – migracja dla bazy **D1**
- `styles.css` – wymuszenie spójnych czcionek i rozmiarów w treści (pasta nie psuje typografii)

## Wymagania (Cloudflare Pages)
1. Utwórz projekt Pages z tego folderu (build: brak).
2. W zakładce **Settings → Functions** dodaj binding D1:
   - **Database binding**: `BLOG_DB`
   - Utwórz instancję D1 i podłącz ją do projektu.
3. W zakładce **Settings → Environment variables** dodaj sekrety:
   - `ADMIN_USER` (np. `123`)
   - `ADMIN_PASS` (np. `123`)

## Migracja bazy (D1)
- W **D1** uruchom migrację ze skryptu `schema.sql` (Console → Query editor → wklej zawartość i Run).

## Użycie
- Wejdź na `/admin.html`, zaloguj się Basic Auth (w panelu wpisz user i hasło).
- Dodaj nowy artykuł (obraz – URL, tytuł – na kartę, nagłówek – lead, treść – wklejany HTML/tekst).
- Karty pojawią się automatycznie na `index.html` (sekcja „Najnowsze artykuły”) oraz na `blog.html`.

## Bezpieczeństwo
- Panel używa **Basic Auth** (hasło przesyłane przez HTTPS). W produkcji rozważ JWT/sesje + Turnstile.
- API POST wymaga poprawnych danych logowania (Basic Auth w nagłówku).

## Uwaga o treści (wklejana z edytorów)
- Serwer usuwa atrybuty `style=` z treści.
- CSS `.post-content *` wymusza spójny font i rozmiar, więc wklejki nie „psują” layoutu.

## Rozszerzenia na później
- Edycja/usuwanie wpisów (PUT/DELETE)
- Upload obrazów do R2 (tu używamy URL)
- System rezerwacji i płatności (Stripe) w `/functions/api/*`

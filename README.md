# Product Catalog

Aplikasi katalog produk sederhana menggunakan **React + TailwindCSS**, terhubung ke [Platzi Fake Store API](https://fakeapi.platzi.com).

## Tech Stack

- React 18 + Vite
- React Router (routing & protected route)
- TailwindCSS v4
- Docker + nginx (untuk deployment)

## Menjalankan secara lokal (tanpa Docker)

Butuh [Node.js](https://nodejs.org) terinstall.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

### Login demo

API ini mengautentikasi dengan email + password. Isi field **Username** dengan email berikut:

```
Username: john@mail.com
Password: changeme
```

## Menjalankan dengan Docker

Butuh [Docker Desktop](https://www.docker.com/products/docker-desktop) terinstall dan sedang berjalan.

```bash
docker compose up --build
```

Buka `http://localhost:8080`.

Untuk menghentikan:

```bash
docker compose down
```

# PT Maju Jaya Teknologi

Sistem Manajemen Pegawai, Presensi dan Penggajian berbasis Web.

## Features

- Authentication JWT
- Role Admin & User
- CRUD Jabatan
- CRUD Pegawai
- CRUD Presensi
- Rekap Gaji Bulanan
- Dashboard
- Export PDF
- Export Excel
- Docker PostgreSQL

---

## Tech Stack

### Backend

- Express JS
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Docker

### Frontend

- Next JS 16
- Tailwind CSS
- Axios
- jsPDF
- XLSX

---

## Project Structure

```bash
pt-maju-jaya-teknologi

├── backend
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── middlewares
│   │   ├── routes
│   │   └── app.js
│   └── package.json

├── frontend
│   ├── src
│   │   ├── app
│   │   ├── components
│   │   └── lib
│   └── package.json

```

## Database Schema

### Jabatan

| Field | Type |
|------|------|
| id_jabatan | INT |
| nama_jabatan | VARCHAR |
| gaji_pokok | DECIMAL |

### Pegawai

| Field | Type |
|------|------|
| id_pegawai | INT |
| nama | VARCHAR |
| email | VARCHAR |
| password | VARCHAR |
| role | ENUM |
| gelar | ENUM |
| id_jabatan | INT |

### Presensi

| Field | Type |
|------|------|
| id_presensi | INT |
| id_pegawai | INT |
| tanggal | DATE |
| status_hadir | ENUM |
| jam_masuk | TIME |
| jam_keluar | TIME |
| terlambat_menit | INT |
| lembur_menit | INT |

---

## API Endpoint

### Auth

POST /auth/login

---

### Jabatan

GET /jabatan

POST /jabatan

PUT /jabatan/:id

DELETE /jabatan/:id

---

### Pegawai

GET /pegawai

POST /pegawai

PUT /pegawai/:id

DELETE /pegawai/:id

GET /pegawai/:id/gaji

---

### Presensi

GET /presensi

POST /presensi

PUT /presensi/:id

DELETE /presensi/:id

---

### Dashboard

GET /dashboard?bulan=MM&tahun=YYYY

---

## Run Backend

```bash
cd backend

npm install

npm run dev
```

---

## Run Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Run Database Docker

```bash
docker compose up -d
```

---

## Default User

### Admin

```text
email:

admin@mail.com

password:

admin123
```

### User

```text
email:

user@mail.com

password:

user123
```

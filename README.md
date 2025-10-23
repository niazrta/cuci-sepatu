# REST API Daftar Barang Cuci Sepatu

## Deskripsi Umum

Proyek ini merupakan tugas tugas responsi untuk modul 1 pembuatan API dengan JavaScript. API ini dibuat menggunakan Node.js dan Express.js, berfungsi untuk mengelola data sepatu yang sedang dicuci pada sebuah layanan jasa cuci sepatu.

Tujuan utama proyek ini adalah untuk mempermudah proses pencatatan, pemantauan, dan pembaruan status cucian sepatu secara digital melalui REST API sederhana.

## Tujuan

1. Mengimplementasikan konsep CRUD (Create, Read, Update, Delete) dalam REST API.
2. Meningkatkan pemahaman penggunaan Express.js sebagai framework backend.
3. Mengelola data menggunakan database PostgreSQL melalui Supabase.
4. Membangun sistem pencatatan yang relevan dengan kebutuhan bisnis nyata.

## Fitur Utama API

| Metode | Endpoint      | Deskripsi                                              |
| ------ | ------------- | ------------------------------------------------------ |
| GET    | /items        | Menampilkan seluruh daftar sepatu yang sedang dicuci.  |
| GET    | /items?status | Menampilkan daftar sepatu berdasarkan status tertentu. |
| POST   | /items        | Menambahkan data sepatu baru ke dalam daftar.          |
| PUT    | /items/:id    | Memperbarui data sepatu berdasarkan ID.                |
| DELETE | /items/:id    | Menghapus data sepatu yang sudah selesai dicuci.       |

## Struktur Data

Contoh struktur data sepatu yang disimpan:

```json
{
  "id": 1,
  "name": "Nike Air Force 1",
  "status": "Sedang Dicuci",
  "created_at": "2025-10-23T04:05:21.000Z",
  "updated_at": "2025-10-23T04:05:21.000Z"
}
```

Keterangan:

- **id** → Nomor unik sepatu (auto increment)
- **name** → Nama sepatu atau merek
- **status** → Status proses cuci (Sedang Dicuci, Selesai, Menunggu)
- **created_at** → Timestamp ketika data dibuat
- **updated_at** → Timestamp terakhir data diupdate

## Status yang Tersedia

API ini mendukung tiga status utama:

- `Sedang Dicuci` - Sepatu sedang dalam proses pencucian
- `Selesai` - Sepatu sudah selesai dicuci
- `Menunggu` - Sepatu menunggu untuk diproses

## Fitur Filter

API ini dilengkapi dengan fitur filter berdasarkan status:

```
GET /items?status=Selesai
```

akan menampilkan hanya sepatu yang sudah selesai dicuci.

## Alur Kerja API

1. Pengguna mengirimkan permintaan HTTP (GET, POST, PUT, DELETE) ke server.
2. Server memproses permintaan menggunakan Express.js.
3. Data sepatu disimpan atau diambil dari database PostgreSQL melalui Supabase.
4. Server mengembalikan respons dalam format JSON.

## Teknologi yang Digunakan

- **Node.js** – Runtime environment untuk menjalankan JavaScript di sisi server
- **Express.js** – Framework untuk membangun REST API dengan cepat dan sederhana
- **PostgreSQL** – Database relasional untuk penyimpanan data
- **Supabase** – Database as a Service untuk hosting PostgreSQL
- **postgres** – Library untuk koneksi ke database PostgreSQL
- **dotenv** – Untuk mengelola environment variables
- **@faker-js/faker** – Library untuk generate data dummy (seeding)

## Instalasi dan Setup

1. Clone repository ini
2. Install dependencies:
   ```bash
   npm install
   ```
3. Buat file `.env` dan isi dengan connection string Supabase:
   ```
   DATABASE_URL=postgresql://username:password@host:port/database
   ```
4. Jalankan server:
   ```bash
   node index.js
   ```
5. Server akan berjalan di `http://localhost:3000`

## Database Schema

Tabel `items` memiliki struktur sebagai berikut:

```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Contoh Request dan Response

### GET /items

**Request:**

```
GET http://localhost:3000/items
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "Converse Chuck Taylor",
    "status": "Selesai",
    "created_at": "2025-10-23T04:05:21.000Z",
    "updated_at": "2025-10-23T04:05:46.000Z"
  },
  {
    "id": 2,
    "name": "Nike Air Max",
    "status": "Sedang Dicuci",
    "created_at": "2025-10-23T04:05:28.000Z",
    "updated_at": "2025-10-23T04:05:28.000Z"
  }
]
```

### POST /items

**Request:**

```
POST http://localhost:3000/items
Content-Type: application/json

{
  "name": "Nike Air Max",
  "status": "Sedang Dicuci"
}
```

**Response:**

```json
{
  "id": 3,
  "name": "Nike Air Max",
  "status": "Sedang Dicuci",
  "created_at": "2025-10-23T04:05:21.000Z",
  "updated_at": "2025-10-23T04:05:21.000Z"
}
```

### PUT /items/:id

**Request:**

```
PUT http://localhost:3000/items/1
Content-Type: application/json

{
  "name": "Nike Air Max - Updated",
  "status": "Selesai"
}
```

**Response:**

```json
{
  "id": 1,
  "name": "Nike Air Max - Updated",
  "status": "Selesai",
  "created_at": "2025-10-23T04:05:21.000Z",
  "updated_at": "2025-10-23T04:05:46.000Z"
}
```

### DELETE /items/:id

**Request:**

```
DELETE http://localhost:3000/items/1
```

**Response:**

```
Status: 204 No Content
```

### GET /items dengan Filter

**Request:**

```
GET http://localhost:3000/items?status=Selesai
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "Converse Chuck Taylor",
    "status": "Selesai",
    "created_at": "2025-10-23T04:05:21.000Z",
    "updated_at": "2025-10-23T04:05:46.000Z"
  }
]
```

## Error Handling

API ini menghasilkan error response dalam format berikut:

### 400 Bad Request

```json
{
  "error": "Name and status are required"
}
```

## Testing dengan PowerShell

Anda dapat menguji API menggunakan PowerShell dengan perintah berikut:

### Create Item

```powershell
$body = @{name="Sepatu Nike"; status="Sedang Dicuci"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/items" -Method POST -Body $body -ContentType "application/json"
```

### Get All Items

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/items" -Method GET
```

### Get Items by Status

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/items?status=Selesai" -Method GET
```

### Update Item

```powershell
$body = @{name="Updated Name"; status="Selesai"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/items/1" -Method PUT -Body $body -ContentType "application/json"
```

### Delete Item

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/items/1" -Method DELETE
```

## Seeding Data

Untuk mengisi database dengan data dummy, jalankan:

```bash
node seed.js
```

## Hasil Akhir

Dengan adanya API ini, proses pengelolaan data sepatu menjadi lebih mudah, terstruktur, dan dapat dikembangkan ke sistem front-end di masa depan, seperti dashboard berbasis web atau aplikasi mobile.

API ini siap untuk deployment ke platform seperti Vercel atau Heroku dengan database Supabase sebagai backend storage.

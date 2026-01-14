# Inventory & User Management System

Sistem manajemen inventaris barang dan kontrol akses pengguna yang dibangun menggunakan arsitektur modern berbasis **Laravel 12**, **React Vite TypeScript**, dan **Bootstrap 5**.

---

## Instalasi & Setup Lokal

### 1. Tools

- PHP >= 8.2 & Composer
- Node.js & NPM
- MySQL

### 2. Clone Project

```bash
# Clone project
git clone https://github.com/riowidywasa/inventory-control
```

### 3. Backend (Laravel)

```bash
cd inventory-control/be

# Setup Environment
copy .env.example .env

# Install dependensi
composer install

# Generate Key
php artisan key:generate

# Konfigurasi Database di .env
# DB_DATABASE=db_inventory
# DB_USERNAME=root
# DB_PASSWORD=

# Migrasi & Seed Data
php artisan migrate --seed

# Jalankan Server
php artisan serve
```

### 4. Frontend (React)

```bash
cd inventory-control/fe

# Install dependensi
npm install


# Jalankan Server
npm run dev
```

---

## Fitur yang Sudah Selesai

### Modul Inventaris

- **Real-time Inventory:** Penambahan barang tanpa refresh halaman.
- **Latest Sorting:** Data terbaru otomatis muncul di posisi paling atas.
- **Smart Stock Indicator:** Badge stok otomatis berubah warna (Info/Warning) sesuai jumlah unit.
- **Stock Reduction:** Fitur penjualan produk dengan validasi stok instan melalui SweetAlert2.

### Modul User & Role

- **Bulk Role Update:** Perubahan role user langsung melalui dropdown terintegrasi API.
- **User Profiling:** Tampilan informasi mengenai data user.

---

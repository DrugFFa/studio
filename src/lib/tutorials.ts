
export type TutorialStep = {
  title: string;
  content: string;
  code: string;
};

export type Tutorial = {
  slug: string;
  title: string;
  description: string;
  steps: TutorialStep[];
};

export const tutorials: Tutorial[] = [
  {
    slug: "setup-laravel",
    title: "Setup Proyek Laralie",
    description: "Panduan lengkap untuk menyiapkan lingkungan pengembangan Laravel dari awal. Studi kasus: Memulai proyek aplikasi katalog buku digital bernama Laralie.",
    steps: [
      {
        title: "Instalasi Composer",
        content: "Laravel menggunakan Composer untuk mengelola semua dependensinya, seperti pustaka dan paket. Composer adalah manajer dependensi untuk PHP. Pastikan Anda sudah menginstalnya. Jika belum, Anda bisa mengunduhnya dari situs resmi getcomposer.org. Perintah ini akan mengunduh dan memverifikasi installer.",
        code: "php -r \"copy('https://getcomposer.org/installer', 'composer-setup.php');\"\nphp -r \"if (hash_file('sha384', 'composer-setup.php') === 'dac665fdc30fdd8ec78b38b9dd00c64f2008b6a129237a70a5d2204ae54fde15f69e695d21b7a61a026bde3fb445f17d') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;\"\nphp composer-setup.php\nphp -r \"unlink('composer-setup.php');\""
      },
      {
        title: "Buat Proyek Laravel Baru",
        content: "Setelah Composer terinstal, Anda dapat membuat proyek Laravel baru. Kita akan menamai proyek aplikasi katalog buku kita 'laralie'. Perintah ini akan membuat direktori baru bernama 'laralie' dan mengunduh semua file boilerplate Laravel ke dalamnya.",
        code: "composer create-project --prefer-dist laravel/laravel laralie"
      },
      {
        title: "Jalankan Development Server",
        content: "Masuk ke direktori proyek Anda dan gunakan perintah `serve` dari Artisan CLI (Command Line Interface) Laravel. Perintah ini akan menjalankan server pengembangan lokal, biasanya di http://127.0.0.1:8000. Anda bisa melihat halaman selamat datang Laravel di browser Anda.",
        code: "cd laralie\nphp artisan serve"
      },
      {
        title: "Konfigurasi Lingkungan",
        content: "File `.env` digunakan untuk menyimpan semua variabel lingkungan sensitif seperti kredensial database dan kunci API. Salin file contoh `.env.example` menjadi `.env`. Kemudian, buat kunci aplikasi unik dengan perintah `key:generate`. Kunci ini digunakan untuk mengamankan sesi dan data terenkripsi lainnya.",
        code: "cp .env.example .env\nphp artisan key:generate"
      }
    ]
  },
  {
    slug: "simple-crud",
    title: "CRUD Buku (Create, Read, Update, Delete)",
    description: "Membangun fungsionalitas inti untuk mengelola data buku di aplikasi Laralie. Kita akan membuat Model, Migrasi, Controller, dan Rute untuk operasi CRUD buku.",
    steps: [
      {
        title: "Buat Model & Migrasi untuk Buku",
        content: "Model dalam Laravel merepresentasikan sebuah tabel di database. Migrasi adalah sistem kontrol versi untuk skema database Anda. Perintah `make:model Book -m` akan membuat file model `Book.php` di direktori `app/Models` dan sebuah file migrasi di `database/migrations` untuk tabel buku.",
        code: "php artisan make:model Book -m"
      },
      {
        title: "Definisikan Skema Migrasi Buku",
        content: "Buka file migrasi yang baru saja dibuat. Di dalam metode `up`, kita akan mendefinisikan kolom-kolom untuk tabel `books`. Kita memerlukan `id` (kunci utama), `title` (judul buku), `year` (tahun terbit), dan `genre`. Timestamps akan secara otomatis menambahkan kolom `created_at` dan `updated_at`.",
        code: "use Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        Schema::create('books', function (Blueprint $table) {\n            $table->id();\n            $table->string('title');\n            $table->year('year');\n            $table->string('genre');\n            $table->timestamps();\n        });\n    }\n};"
      },
      {
        title: "Jalankan Migrasi Database",
        content: "Setelah mendefinisikan skema, jalankan perintah `migrate` untuk membuat tabel `books` di dalam database Anda. Pastikan Anda telah mengkonfigurasi koneksi database Anda (seperti MySQL atau SQLite) dengan benar di file `.env`.",
        code: "php artisan migrate"
      },
      {
        title: "Buat Controller untuk Buku",
        content: "Controller bertanggung jawab untuk menangani logika permintaan HTTP dan berinteraksi dengan model. Flag `--resource` sangat berguna karena secara otomatis akan membuat controller dengan metode-metode untuk setiap operasi CRUD standar (index, create, store, show, edit, update, destroy).",
        code: "php artisan make:controller BookController --resource"
      },
      {
        title: "Definisikan Rute Resource",
        content: "Terakhir, kita perlu mendaftarkan rute agar aplikasi tahu URL mana yang harus dipetakan ke metode mana di `BookController`. Buka file `routes/web.php` dan tambahkan rute resource. `Route::resource` adalah cara cepat untuk membuat semua rute yang diperlukan untuk operasi CRUD buku.",
        code: "use App\\Http\\Controllers\\BookController;\n\nRoute::resource('books', BookController::class);"
      }
    ]
  },
  {
    slug: "authentication",
    title: "Sistem Autentikasi Pengguna",
    description: "Implementasikan sistem login dan registrasi yang aman menggunakan Laravel Breeze. Studi kasus: Menambahkan fitur autentikasi agar hanya pengguna terdaftar yang dapat mengelola data buku di aplikasi Laralie.",
    steps: [
      {
        title: "Instalasi Laravel Breeze",
        content: "Laravel Breeze adalah paket autentikasi siap pakai yang ringan dan modern. Ini menyediakan titik awal yang cepat untuk membangun aplikasi Laravel dengan sistem login dan registrasi. Instal Breeze sebagai dependensi pengembangan.",
        code: "composer require laravel/breeze --dev"
      },
      {
        title: "Pasang Scaffolding Breeze",
        content: "Perintah ini akan memasang scaffolding frontend (views, routes, controllers) untuk autentikasi. Kita akan menggunakan stack Blade karena kesederhanaannya, beserta opsi untuk menghasilkan dark mode dan pengujian Pest.",
        code: "php artisan breeze:install"
      },
      {
        title: "Instalasi Dependensi NPM",
        content: "Breeze menggunakan Tailwind CSS untuk styling. Perintah ini akan menginstal semua dependensi frontend yang diperlukan dari `package.json`, termasuk Tailwind CSS dan Alpine.js, yang diperlukan untuk fungsionalitas interaktif pada halaman login dan registrasi.",
        code: "npm install"
      },
      {
        title: "Kompilasi Aset Frontend",
        content: "Jalankan Vite, build tool modern untuk frontend, untuk mengkompilasi file CSS dan JavaScript Anda. Perintah `npm run dev` akan memulai server pengembangan Vite yang akan memantau perubahan file dan memuat ulang halaman secara otomatis.",
        code: "npm run dev"
      },
      {
        title: "Jalankan Migrasi Database (Lagi)",
        content: "Instalasi Breeze menambahkan beberapa file migrasi baru, termasuk untuk tabel `users` (dengan kolom password), `password_reset_tokens`, dll. Jalankan kembali migrasi untuk membuat tabel-tabel ini di database Anda. Sekarang, aplikasi Laralie Anda memiliki sistem autentikasi yang berfungsi penuh!",
        code: "php artisan migrate"
      }
    ]
  }
];

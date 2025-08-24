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
    description: "Panduan lengkap untuk menyiapkan lingkungan pengembangan Laravel Anda dari awal. Studi kasus: Memulai proyek aplikasi manajemen tugas bernama Laralie.",
    steps: [
      {
        title: "Instalasi Composer",
        content: "Laravel menggunakan Composer untuk mengelola semua dependensinya, seperti pustaka dan paket. Composer adalah manajer dependensi untuk PHP. Pastikan Anda sudah menginstalnya. Jika belum, Anda bisa mengunduhnya dari situs resmi getcomposer.org. Perintah ini akan mengunduh dan memverifikasi installer.",
        code: "php -r \"copy('https://getcomposer.org/installer', 'composer-setup.php');\"\nphp -r \"if (hash_file('sha384', 'composer-setup.php') === 'dac665fdc30fdd8ec78b38b9dd00c64f2008b6a129237a70a5d2204ae54fde15f69e695d21b7a61a026bde3fb445f17d') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;\"\nphp composer-setup.php\nphp -r \"unlink('composer-setup.php');\""
      },
      {
        title: "Buat Proyek Laravel Baru",
        content: "Setelah Composer terinstal, Anda dapat membuat proyek Laravel baru. Kita akan menamai proyek aplikasi manajemen tugas kita 'laralie'. Perintah ini akan membuat direktori baru bernama 'laralie' dan mengunduh semua file boilerplate Laravel ke dalamnya.",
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
    title: "CRUD Sederhana untuk Tugas",
    description: "Pelajari dasar-dasar operasi Create, Read, Update, Delete (CRUD) di Laravel. Studi kasus: Membangun fungsionalitas inti untuk mengelola tugas di aplikasi Laralie.",
    steps: [
      {
        title: "Buat Model & Migrasi",
        content: "Model merepresentasikan sebuah tabel di database Anda. Migrasi adalah cara untuk mengelola skema database Anda secara terprogram. Perintah ini akan membuat file model `Task.php` di `app/Models` dan file migrasi di `database/migrations`.",
        code: "php artisan make:model Task -m"
      },
      {
        title: "Definisikan Skema Migrasi",
        content: "Buka file migrasi yang baru dibuat. Di dalam metode `up`, kita akan mendefinisikan kolom untuk tabel `tasks`. Kita akan memiliki judul (title), deskripsi (description), dan status selesai (completed). Timestamps akan secara otomatis menambahkan kolom `created_at` dan `updated_at`.",
        code: "use Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        Schema::create('tasks', function (Blueprint $table) {\n            $table->id();\n            $table->string('title');\n            $table->text('description')->nullable();\n            $table->boolean('completed')->default(false);\n            $table->timestamps();\n        });\n    }\n};"
      },
      {
        title: "Jalankan Migrasi",
        content: "Setelah mendefinisikan skema, jalankan perintah `migrate` untuk membuat tabel `tasks` di database Anda. Pastikan Anda telah mengkonfigurasi koneksi database Anda dengan benar di file `.env`.",
        code: "php artisan migrate"
      },
      {
        title: "Buat Controller",
        content: "Controller bertugas menangani logika permintaan HTTP. Flag `--resource` akan membuat controller dengan metode untuk setiap operasi CRUD standar (index, create, store, show, edit, update, destroy).",
        code: "php artisan make:controller TaskController --resource"
      },
      {
        title: "Definisikan Rute Resource",
        content: "Terakhir, daftarkan rute untuk 'tasks' di `routes/web.php`. `Route::resource` adalah cara cepat untuk membuat semua rute yang diperlukan untuk operasi CRUD, yang akan dipetakan ke metode-metode di `TaskController`.",
        code: "use App\\Http\\Controllers\\TaskController;\n\nRoute::resource('tasks', TaskController::class);"
      }
    ]
  },
  {
    slug: "authentication",
    title: "Sistem Autentikasi Pengguna",
    description: "Implementasikan sistem login dan registrasi yang aman dan lengkap menggunakan Laravel Breeze. Studi kasus: Menambahkan fitur autentikasi agar setiap pengguna di Laralie hanya bisa melihat tugas mereka sendiri.",
    steps: [
      {
        title: "Instalasi Laravel Breeze",
        content: "Laravel Breeze adalah paket autentikasi yang ringan dan modern. Ini menyediakan titik awal yang sederhana untuk membangun aplikasi Laravel dengan sistem login dan registrasi. Instal Breeze sebagai dependensi pengembangan.",
        code: "composer require laravel/breeze --dev"
      },
      {
        title: "Pasang Scaffolding Breeze",
        content: "Perintah ini akan memasang scaffolding frontend (views, routes, controllers) untuk autentikasi. Kita akan menggunakan stack Blade dengan opsi untuk menghasilkan dark mode dan pengujian Pest.",
        code: "php artisan breeze:install"
      },
      {
        title: "Instalasi Dependensi NPM",
        content: "Breeze menggunakan Tailwind CSS untuk styling. Perintah ini akan menginstal semua dependensi frontend yang diperlukan dari `package.json`, termasuk Tailwind CSS dan Alpine.js.",
        code: "npm install"
      },
      {
        title: "Kompilasi Aset Frontend",
        content: "Jalankan Vite untuk mengkompilasi file CSS dan JavaScript Anda. `npm run dev` akan memulai server pengembangan Vite yang akan memantau perubahan file Anda secara otomatis.",
        code: "npm run dev"
      },
      {
        title: "Jalankan Migrasi Database",
        content: "Instalasi Breeze menambahkan migrasi untuk tabel `users` dan tabel terkait lainnya. Jalankan migrasi untuk memperbarui skema database Anda. Sekarang, Anda akan memiliki fungsionalitas registrasi dan login yang berfungsi penuh!",
        code: "php artisan migrate"
      }
    ]
  }
];

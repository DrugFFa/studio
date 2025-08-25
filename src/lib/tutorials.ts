
export type TutorialStep = {
  title: string;
  content: string;
  code: string;
};

export type Tutorial = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  steps: TutorialStep[];
};

export const tutorials: Tutorial[] = [
  {
    slug: "setup-laravel",
    title: "Setup Proyek Laralie",
    shortTitle: "Setup",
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
    shortTitle: "CRUD",
    description: "Membangun fungsionalitas inti untuk mengelola data buku di aplikasi Laralie. Kita akan membuat Model, Migrasi, Controller, Rute, dan Views untuk operasi CRUD buku.",
    steps: [
      {
        title: "Buat Model & Migrasi untuk Buku",
        content: "Model merepresentasikan tabel di database, dan Migrasi adalah kontrol versi untuk skema database. Perintah `make:model Book -m` membuat model `Book.php` dan file migrasi untuk tabel `books`.",
        code: "php artisan make:model Book -m"
      },
      {
        title: "Definisikan Skema Migrasi Buku",
        content: "Buka file migrasi yang baru dibuat di `database/migrations`. Di metode `up`, definisikan kolom untuk tabel `books`: `id`, `title`, `year`, `genre`, dan `timestamps` untuk `created_at` dan `updated_at`.",
        code: "Schema::create('books', function (Blueprint $table) {\n    $table->id();\n    $table->string('title');\n    $table->year('year');\n    $table->string('genre');\n    $table->timestamps();\n});"
      },
      {
        title: "Jalankan Migrasi Database",
        content: "Jalankan perintah `migrate` untuk membuat tabel `books` di database. Pastikan koneksi database di file `.env` sudah benar.",
        code: "php artisan migrate"
      },
      {
        title: "Buat Controller Resource Buku",
        content: "Controller menangani logika permintaan. Flag `--resource` membuat controller dengan metode standar CRUD (index, create, store, show, edit, update, destroy).",
        code: "php artisan make:controller BookController --resource"
      },
      {
        title: "Definisikan Rute Resource",
        content: "Daftarkan rute di `routes/web.php` untuk memetakan URL ke metode di `BookController`. `Route::resource` adalah cara cepat untuk membuat semua rute CRUD.",
        code: "use App\\Http\\Controllers\\BookController;\n\nRoute::resource('books', BookController::class);"
      },
      {
        title: "Logika Update: Menampilkan Form Edit",
        content: "Di `BookController`, metode `edit(Book $book)` akan menangani tampilan form untuk mengedit data. Laravel secara otomatis akan mencari buku berdasarkan ID dari URL dan menyuntikkannya ke metode. Kita kemudian meneruskan data buku tersebut ke sebuah view bernama `books.edit`.",
        code: "// In BookController.php\n\npublic function edit(Book $book)\n{\n    return view('books.edit', compact('book'));\n}"
      },
      {
        title: "Logika Update: Memproses Perubahan",
        content: "Metode `update(Request $request, Book $book)` akan memvalidasi data yang masuk dari form edit, lalu memperbarui data buku di database. Setelah berhasil, pengguna akan dialihkan kembali ke halaman daftar buku dengan pesan sukses.",
        code: "// In BookController.php\n\npublic function update(Request $request, Book $book)\n{\n    $request->validate([\n        'title' => 'required',\n        'year' => 'required|integer',\n        'genre' => 'required',\n    ]);\n\n    $book->update($request->all());\n\n    return redirect()->route('books.index')\n                    ->with('success','Buku berhasil diperbarui.');\n}"
      },
      {
        title: "Logika Delete: Menghapus Buku",
        content: "Metode `destroy(Book $book)` akan menghapus buku yang dipilih dari database. Setelah menghapus, pengguna akan dialihkan kembali ke halaman daftar buku dengan pesan sukses. Form untuk menghapus biasanya hanya berisi sebuah tombol di dalam view.",
        code: "// In BookController.php\n\npublic function destroy(Book $book)\n{\n    $book->delete();\n\n    return redirect()->route('books.index')\n                    ->with('success','Buku berhasil dihapus.');\n}"
      }
    ]
  },
  {
    slug: "authentication",
    title: "Sistem Autentikasi Pengguna",
    shortTitle: "Auth",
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

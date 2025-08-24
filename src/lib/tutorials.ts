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
    title: "Setup Laravel",
    description: "Get your Laravel development environment up and running in a few simple steps.",
    steps: [
      {
        title: "Install Composer",
        content: "Laravel utilizes Composer to manage its dependencies. First, you need to have Composer installed on your machine. If you don't have it, download it from getcomposer.org.",
        code: "php -r \"copy('https://getcomposer.org/installer', 'composer-setup.php');\"\nphp -r \"if (hash_file('sha384', 'composer-setup.php') === 'dac665fdc30fdd8ec78b38b9dd00c64f2008b6a129237a70a5d2204ae54fde15f69e695d21b7a61a026bde3fb445f17d') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;\"\nphp composer-setup.php\nphp -r \"unlink('composer-setup.php');\""
      },
      {
        title: "Create a New Laravel Project",
        content: "Once Composer is installed, you can create a new Laravel project using the Composer `create-project` command.",
        code: "composer create-project --prefer-dist laravel/laravel laravel-leap-app"
      },
      {
        title: "Start the Development Server",
        content: "Navigate into your new project directory and use the Artisan CLI's `serve` command to start a local development server.",
        code: "cd laravel-leap-app\nphp artisan serve"
      },
      {
        title: "Configure Environment",
        content: "Copy the `.env.example` file to `.env`. This file contains all the environment variables for your application. Then, generate an application key.",
        code: "cp .env.example .env\nphp artisan key:generate"
      }
    ]
  },
  {
    slug: "simple-crud",
    title: "Simple CRUD",
    description: "Learn the fundamentals of Create, Read, Update, and Delete operations in Laravel.",
    steps: [
      {
        title: "Create Model and Migration",
        content: "Generate a new model and its corresponding database migration file for a 'Task' resource.",
        code: "php artisan make:model Task -m"
      },
      {
        title: "Define Migration Schema",
        content: "Open the newly created migration file in `database/migrations` and define the schema for your `tasks` table.",
        code: "Schema::create('tasks', function (Blueprint $table) {\n    $table->id();\n    $table->string('title');\n    $table->text('description')->nullable();\n    $table->boolean('completed')->default(false);\n    $table->timestamps();\n});"
      },
      {
        title: "Run Migrations",
        content: "Execute the migration to create the 'tasks' table in your database. Make sure your database is configured in the `.env` file.",
        code: "php artisan migrate"
      },
      {
        title: "Create Controller",
        content: "Generate a resourceful controller to handle all the CRUD logic for your tasks.",
        code: "php artisan make:controller TaskController --resource"
      },
      {
        title: "Define Routes",
        content: "In your `routes/web.php` file, define a resource route that maps all the standard CRUD actions to your `TaskController`.",
        code: "use App\\Http\\Controllers\\TaskController;\n\nRoute::resource('tasks', TaskController::class);"
      }
    ]
  },
  {
    slug: "authentication",
    title: "Authentication",
    description: "Implement a complete login and registration system with Laravel's starter kits.",
    steps: [
      {
        title: "Install Laravel Breeze",
        content: "Laravel Breeze provides a minimal and simple starting point for building a Laravel application with authentication.",
        code: "composer require laravel/breeze --dev"
      },
      {
        title: "Install Breeze Scaffolding",
        content: "Install the Breeze scaffolding with Blade templates. This will generate all the necessary routes, controllers, and views for authentication.",
        code: "php artisan breeze:install"
      },
      {
        title: "Install NPM Dependencies",
        content: "Install the frontend dependencies required by the authentication scaffolding.",
        code: "npm install"
      },
      {
        title: "Compile Assets",
        content: "Compile your frontend assets using Vite.",
        code: "npm run dev"
      },
      {
        title: "Run Migrations",
        content: "The Breeze installation added user-related migrations. Run them to update your database schema.",
        code: "php artisan migrate"
      }
    ]
  }
];

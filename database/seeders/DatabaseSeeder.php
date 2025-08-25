<?php

namespace Database\Seeders;

use App\Models\Dashboard;
use App\Models\Home;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

     Dashboard::factory(10)->Create();
    }
}

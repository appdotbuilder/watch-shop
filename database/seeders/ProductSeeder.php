<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = Category::all();

        foreach ($categories as $category) {
            // Create 8-12 products per category
            Product::factory()
                ->count(random_int(8, 12))
                ->create(['category_id' => $category->id]);
            
            // Create 2-3 featured products per category
            Product::factory()
                ->count(random_int(2, 3))
                ->featured()
                ->create(['category_id' => $category->id]);
        }
    }
}
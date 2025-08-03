<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Luxury Watches',
                'description' => 'Premium timepieces from the world\'s most prestigious brands',
            ],
            [
                'name' => 'Sports Watches',
                'description' => 'Durable and functional watches designed for active lifestyles',
            ],
            [
                'name' => 'Smart Watches',
                'description' => 'Connected timepieces with advanced digital features',
            ],
            [
                'name' => 'Classic Watches',
                'description' => 'Timeless designs that never go out of style',
            ],
            [
                'name' => 'Dress Watches',
                'description' => 'Elegant timepieces perfect for formal occasions',
            ],
            [
                'name' => 'Diving Watches',
                'description' => 'Water-resistant watches built for underwater adventures',
            ],
        ];

        foreach ($categories as $category) {
            Category::create([
                'name' => $category['name'],
                'slug' => Str::slug($category['name']),
                'description' => $category['description'],
                'is_active' => true,
            ]);
        }
    }
}
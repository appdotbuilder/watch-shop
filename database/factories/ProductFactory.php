<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $brands = ['Rolex', 'Omega', 'Seiko', 'Citizen', 'Casio', 'TAG Heuer', 'Breitling', 'Tissot'];
        $watchTypes = ['Classic', 'Sport', 'Automatic', 'Chronograph', 'Diving', 'Smart', 'Dress'];
        
        $brand = fake()->randomElement($brands);
        $type = fake()->randomElement($watchTypes);
        $name = $brand . ' ' . $type . ' ' . fake()->randomNumber(4);
        
        $price = fake()->randomFloat(2, 100, 5000);
        $salePrice = fake()->boolean(30) ? fake()->randomFloat(2, $price * 0.6, $price * 0.9) : null;

        return [
            'name' => $name,
            'slug' => Str::slug($name . '-' . fake()->unique()->randomNumber(3)),
            'description' => fake()->paragraphs(3, true),
            'short_description' => fake()->sentence(12),
            'price' => $price,
            'sale_price' => $salePrice,
            'sku' => fake()->unique()->regexify('[A-Z]{3}[0-9]{6}'),
            'stock_quantity' => fake()->numberBetween(0, 100),
            'brand' => $brand,
            'is_featured' => fake()->boolean(20),
            'is_active' => true,
            'category_id' => Category::factory(),
            'specifications' => [
                'Case Material' => fake()->randomElement(['Stainless Steel', 'Gold', 'Silver', 'Titanium']),
                'Band Material' => fake()->randomElement(['Leather', 'Metal', 'Rubber', 'Fabric']),
                'Water Resistance' => fake()->randomElement(['30m', '50m', '100m', '200m', '300m']),
                'Movement' => fake()->randomElement(['Automatic', 'Quartz', 'Manual']),
                'Case Diameter' => fake()->randomElement(['38mm', '40mm', '42mm', '44mm', '46mm']),
                'Crystal' => fake()->randomElement(['Sapphire', 'Mineral', 'Hardlex']),
            ],
        ];
    }

    /**
     * Indicate that the product is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }

    /**
     * Indicate that the product is on sale.
     */
    public function onSale(): static
    {
        return $this->state(function (array $attributes) {
            return [
                'sale_price' => $attributes['price'] * 0.8,
            ];
        });
    }
}
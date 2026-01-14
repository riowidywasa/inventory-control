<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Laptop ASUS ROG',
                'stock' => 10,
                'price' => 15000000.00
            ],
            [
                'name' => 'Mouse Gaming Logitech',
                'stock' => 50,
                'price' => 500000.00
            ],
            [
                'name' => 'Keyboard Mechanical Keychron',
                'stock' => 30,
                'price' => 1200000.00
            ],
            [
                'name' => 'Monitor LG UltraWide 29"',
                'stock' => 15,
                'price' => 4500000.00
            ],
            [
                'name' => 'Headset Gaming HyperX',
                'stock' => 25,
                'price' => 1100000.00
            ],
            [
                'name' => 'SSD Samsung 1TB',
                'stock' => 40,
                'price' => 1800000.00
            ],
            [
                'name' => 'RAM Corsair 16GB',
                'stock' => 35,
                'price' => 1300000.00
            ],
            [
                'name' => 'Power Supply Cooler Master 650W',
                'stock' => 20,
                'price' => 1400000.00
            ],
            [
                'name' => 'Webcam Logitech C920',
                'stock' => 18,
                'price' => 1600000.00
            ],
            [
                'name' => 'Laptop Stand Aluminium',
                'stock' => 60,
                'price' => 350000.00
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}

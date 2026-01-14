<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;

class ProductController extends Controller
{
 use ApiResponse;

 public function index(Request $request)
 {
  $perPage = $request->get('per_page', 10);
  $products = Product::latest()->paginate($perPage);

  return $this->successResponse(
   $products,
   'Daftar barang dengan pagination berhasil diambil'
  );
 }

 public function store(Request $request)
 {
  $validated = $request->validate([
   'name'  => 'required|string',
   'stock' => 'required|integer|min:0',
   'price' => 'required|numeric',
  ]);

  $product = Product::create($validated);
  return $this->successResponse($product, 'Produk berhasil ditambah', 201);
 }

 public function sell(Request $request, $id)
 {
  $request->validate(['quantity' => 'required|integer|min:1']);

  $product = Product::findOrFail($id);
  $qty = $request->quantity;

  if ($product->stock < $qty) {
   return $this->errorResponse(
    'Stok tidak mencukupi!',
    400,
    ['current_stock' => $product->stock]
   );
  }

  $product->decrement('stock', $qty);

  return $this->successResponse(
   $product->fresh(),
   'Penjualan berhasil',
   200,
   ['sold_at' => now()->toDateTimeString()]
  );
 }
}

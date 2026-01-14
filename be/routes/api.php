<?php 

use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'index']);
Route::post('/products', [ProductController::class, 'store']);
Route::post('/products/{id}/sell', [ProductController::class, 'sell']);

// Modul User
Route::get('/users', [UserController::class, 'index']);
Route::put('/users/{id}/change-role', [UserController::class, 'changeRole']);

?>
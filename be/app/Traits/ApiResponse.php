<?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;
use Illuminate\Pagination\LengthAwarePaginator;

trait ApiResponse
{
 public function successResponse($data, $message = "Success", $code = 200, $meta = null): JsonResponse
 {
  $response = [
   'message' => $message,
   'data'    => $data,
   'meta'    => $meta
  ];

  if ($data instanceof LengthAwarePaginator) {
   $response['data'] = $data->items();
   $response['meta'] = array_merge($meta ?? [], [
    'total'        => $data->total(),
    'per_page'     => $data->perPage(),
    'total_pages'  => $data->lastPage(),
    'current_page' => $data->currentPage(),
   ]);
  }

  return response()->json($response, $code);
 }

 public function errorResponse($message = "Error", $code = 400, $data = null, $meta = null): JsonResponse
 {
  return response()->json([
   'message' => $message,
   'data'    => $data,
   'meta'    => $meta
  ], $code);
 }
}

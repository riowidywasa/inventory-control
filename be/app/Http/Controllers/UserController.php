<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;

class UserController extends Controller
{
    use ApiResponse;

    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $users = User::with('role')->latest()->paginate($perPage);

        $formatted = $users->map(function ($user) {
            return [
                'id' => $user->id,
                'display' => $user->name . ' - ' . ($user->role->name ?? 'No Role'),
                'email' => $user->email
            ];
        });

        return $this->successResponse($formatted, 'Daftar user berhasil dimuat');
    }

    public function changeRole(Request $request, $id)
    {
        $request->validate([
            'role_id' => 'required|exists:roles,id'
        ]);

        $user = User::findOrFail($id);
        $user->update(['role_id' => $request->role_id]);

        return $this->successResponse(
            $user->load('role'),
            'Role berhasil diubah'
        );
    }
}

<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class KehadiranSKSRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'prodi_id' => 'required',
            'sks' => 'required',
            'kehadiran' => 'required',
            'maksimum_absen' => 'required',
            'status' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'prodi_id.required' => 'Program Studi harus diisi',
            'kehadiran.required' => 'Kehadiran harus diisi',
            'maksimum_absen.required' => 'Max Absen harus diisi',
            'sks.required' => 'SKS harus diisi',
            'status.required' => 'Status harus diisi',
            'status.boolean' => 'Status harus boolean',
        ];

    }
}

<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class MaxSKSRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'prodi_id' => 'required',
            'dari_ips' => 'required',
            'sampai_ips' => 'required',
            'sks' => 'required',
            'kelompok_id' => 'required',
            'semester_pendek' => 'required|boolean',
            'status' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'prodi_id.required' => 'Program Studi harus diisi',
            'dari_ips.required' => 'Dari IPS harus diisi',
            'sampai_ips.required' => 'Sampai IPS harus diisi',
            'sks.required' => 'SKS harus diisi',
            'kelompok_id.required' => 'Kelompok harus diisi',
            'semester_pendek.required' => 'Semester Pendek harus diisi',
            'status.required' => 'Status harus diisi',
            'semester_pendek.boolean' => 'Semester Pendek harus boolean',
            'status.boolean' => 'Status harus boolean',
        ];

    }
}

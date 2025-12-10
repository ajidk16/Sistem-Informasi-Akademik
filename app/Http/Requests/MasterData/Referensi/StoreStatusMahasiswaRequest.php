<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class StoreStatusMahasiswaRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'kode' => 'required|string|max:255',
            'kampus_id' => 'nullable|string|max:255',
            'nama' => 'required|string|max:255',
            'nilai' => 'required|integer',
            'status_semester' => 'required|boolean',
            'keluar' => 'required|boolean',
            'status_kembali' => 'required|boolean',
            'def' => 'required|boolean',
            'lulus' => 'required|boolean',
            'status' => 'required|boolean',
        ];
    }

    public function messages()
    {
        return [
            'kode.required' => 'Kode wajib diisi.',
            'nama.required' => 'Nama wajib diisi.',
            'nilai.required' => 'Nilai wajib diisi.',
            // Tambahkan pesan lain sesuai kebutuhan
        ];
    }
}

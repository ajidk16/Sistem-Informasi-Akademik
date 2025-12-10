<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class GolonganRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $method = $this->method();
        if ($method === 'POST') {
            return [
                'kode' => 'required|string|max:10',
                'kategori' => 'required|string|max:50',
                'pangkat' => 'required|string|max:50',
                'nama' => 'required|string|max:100',
                'tunjangan_fungsional' => 'nullable|numeric|min:0',
                'tunjangan_sks' => 'nullable|numeric|min:0',
                'tunjangan_transport' => 'nullable|numeric|min:0',
                'tunjangan_tetap' => 'nullable|numeric|min:0',
                'prodi_id' => 'required|exists:m_prodi,id',
                'status' => 'required|in:aktif,nonaktif',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            return [
                'kode' => 'required|string|max:10',
                'kategori' => 'required|string|max:50',
                'pangkat' => 'required|string|max:50',
                'nama' => 'required|string|max:100',
                'tunjangan_fungsional' => 'nullable|numeric|min:0',
                'tunjangan_sks' => 'nullable|numeric|min:0',
                'tunjangan_transport' => 'nullable|numeric|min:0',
                'tunjangan_tetap' => 'nullable|numeric|min:0',
                'prodi_id' => 'required|exists:m_prodi,id',
                'status' => 'required|in:aktif,nonaktif',
            ];
        }

        return [];
    }
}

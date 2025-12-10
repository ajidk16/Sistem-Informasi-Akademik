<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class FormulirPmbRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {

        $rules = [
            'nama' => 'required|string',
            'jumlah_pilihan' => 'required|integer',
            'harga' => 'required|integer',
            'gelombang_id' => 'required',
            'program_id' => 'required',
            'jenjang_id' => 'required',
            'usm' => 'required|boolean',
            'wawancara' => 'required|boolean',
            'prasyarat' => 'required|boolean',
            'keterangan' => 'nullable|string',
            'status' => 'required|boolean',
        ];

        return $rules;
    }

    public function messages(): array
    {
        return [
            'nama.required' => 'Nama wajib diisi.',
            'gelombang_id.required' => 'Gelombang wajib diisi.',
            'program_id.required' => 'Program Studi wajib diisi.',
            'jenjang_id.required' => 'Jenjang wajib diisi.',
            'jumlah_pilihan.required' => 'Jumlah Pilihan wajib diisi.',
            'harga.required' => 'Harga wajib diisi.',
            'usm.required' => 'Usm wajib diisi.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }
}

<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class PaketMatakuliahRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'prodi_id' => 'required',
            'kurikulum_id' => 'required',
            'name' => 'required',
            'deskripsi' => 'nullable',
            'status' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'prodi_id.required' => 'Program Studi harus diisi',
            'kurikulum_id.required' => 'Kurikulum harus diisi',
            'name.required' => 'Nama harus diisi',
            'status.required' => 'Status harus diisi',
        ];

    }
}

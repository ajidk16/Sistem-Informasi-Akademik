<?php

namespace App\Http\Requests\Baa;

use Illuminate\Foundation\Http\FormRequest;

class KelasRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'nama' => 'required|string|max:255',
            'program_id' => 'required|string|max:255',
            'prodi_id' => 'required|integer',
            'kampus_id' => 'required|integer',
            'tahun_id' => 'required|string|max:36',
            'kapasitas_max' => 'required|integer',
            'kapasitas_min' => 'required|integer',
            'status' => 'required|boolean',
        ];
    }
}

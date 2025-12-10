<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class SetupPmbSumberInformasiRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {

        return [
            'kode' => 'required',
            'nama' => 'required|string',
            'catatan' => 'required|string',
            'status' => 'required|boolean',
        ];
    }

    public function messages()
    {
        return [
            'kode.required' => 'Kode wajib diisi.',
            'nama.required' => 'Nama wajib diisi.',
            'catatan.required' => 'Catatan wajib diisi.',
            'status.required' => 'Status wajib diisi.',
        ];
    }
}

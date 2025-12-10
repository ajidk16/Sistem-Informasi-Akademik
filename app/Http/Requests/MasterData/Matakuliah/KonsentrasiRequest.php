<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class KonsentrasiRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'kode' => 'required|string|max:20|unique:m_konsentrasi,kode,'.$this->id,
            'nama' => 'required|string|max:100',
            'keterangan' => 'nullable|string|max:255',
            'status' => 'required|boolean',
        ];
    }

    public function attributes()
    {
        return [
            'kode' => 'Kode Konsentrasi',
            'nama' => 'Nama Konsentrasi',
            'keterangan' => 'Keterangan',
            'status' => 'Status',
        ];
    }
}

<?php

namespace App\Http\Requests\Baa\Wisuda;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMWisudaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('baa.wisuda.setup-wisuda.update');
    }

    public function rules(): array
    {
        return [
            'fakultas_id' => ['nullable', 'integer', 'exists:faculties,id'],
            'tahun_akademik_id' => ['nullable'],
            'sk_wisudawan' => ['nullable', 'string', 'max:255'],
            'nama' => ['required', 'string', 'max:255'],
            'keterangan' => ['nullable', 'string'],
            'tanggal_mulai' => ['nullable', 'date'],
            'tanggal_selesai' => ['nullable', 'date'],
            'tanggal_wisuda' => ['nullable', 'date'],
            'tanggal_mulai_koreksi' => ['nullable', 'date'],
            'tanggal_selesai_koreksi' => ['nullable', 'date'],
            'tanggal_mulai_serah' => ['nullable', 'date'],
            'tanggal_selesai_serah' => ['nullable', 'date'],
            'tanggal_terbit' => ['nullable', 'date'],
            'file' => ['nullable', 'file', 'mimes:pdf,doc,docx'],
            'jumlah' => ['nullable', 'integer', 'min:0'],
            'no_universitas' => ['nullable', 'integer'],
            'no_fakultas' => ['nullable', 'integer'],
            'no_prodi' => ['nullable', 'integer'],
            'tahun_s1' => ['nullable', 'string'],
            'tahun_d3' => ['nullable', 'string'],
        ];
    }
}

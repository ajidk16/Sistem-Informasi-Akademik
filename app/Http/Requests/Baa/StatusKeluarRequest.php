<?php

namespace App\Http\Requests\Baa;

use Illuminate\Foundation\Http\FormRequest;

class StatusKeluarRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'mahasiswa_id' => ['required', 'integer', 'exists:m_mahasiswa,id'],
            'status_mahasiswa_id' => ['required', 'integer', 'exists:m_status_mahasiswa,id'],
            'tahun_akademik_id' => ['required', 'integer', 'exists:m_tahun_akademik,id'],
            'sk_tanggal' => ['nullable', 'date'],
            'sk' => ['nullable', 'string', 'max:191'],
            'perihal' => ['nullable', 'string', 'max:255'],
            'no_ijazah' => ['nullable', 'string', 'max:191'],
            'pejabat' => ['nullable', 'string', 'max:191'],
            'jabatan' => ['nullable', 'string', 'max:191'],
            'keterangan' => ['nullable', 'string', 'max:1000'],
        ];
    }
}

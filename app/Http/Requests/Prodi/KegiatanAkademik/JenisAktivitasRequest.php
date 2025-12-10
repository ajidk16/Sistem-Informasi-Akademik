<?php

namespace App\Http\Requests\Prodi\KegiatanAkademik;

use Illuminate\Foundation\Http\FormRequest;

class JenisAktivitasRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $method = $this->method();

        $rules = [];

        if ($method === 'POST') {
            $rules = [
                'nama' => 'required|string|max:255',
                'kode' => 'required|string|max:50|unique:m_jenis_aktivitas,kode',
                'keterangan' => 'nullable|string',
                'non_akademik' => 'boolean',
                'mbkm' => 'boolean',
                'ta' => 'boolean',
                'status' => 'nullable|boolean',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules = [
                'nama' => 'required|string|max:255',
                'kode' => 'required|string|max:50',
                'keterangan' => 'nullable|string',
                'non_akademik' => 'boolean',
                'mbkm' => 'boolean',
                'ta' => 'boolean',
                'status' => 'nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {

        return [
            'nama.required' => 'Nama jenis aktivitas harus diisi.',
            'kode.required' => 'Kode jenis aktivitas harus diisi.',
            'kode.unique' => 'Kode jenis aktivitas sudah digunakan.',
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'non_akademik.boolean' => 'Non akademik harus berupa true atau false.',
            'mbkm.boolean' => 'MBKM harus berupa true atau false.',
            'ta.boolean' => 'TA harus berupa true atau false.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }
}

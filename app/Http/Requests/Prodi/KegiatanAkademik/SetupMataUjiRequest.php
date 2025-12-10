<?php

namespace App\Http\Requests\Prodi\KegiatanAkademik;

use Illuminate\Foundation\Http\FormRequest;

class SetupMataUjiRequest extends FormRequest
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
                'kode' => 'nullable|string|max:255',
                'nama' => 'required|string|max:255',
                'kegiatan_id' => 'required|exists:m_kegiatan_akademik,id',
                'isi_materi' => 'nullable|string',
                'keterangan' => 'nullable|string',
                'kampus_id' => 'required|exists:m_kampus,id',
                'status' => 'nullable|boolean',
            ];
        } else {
            $rules = [
                'kode' => 'nullable|string|max:255',
                'nama' => 'required|string|max:255',
                'kegiatan_id' => 'required|exists:m_kegiatan_akademik,id',
                'isi_materi' => 'nullable|string',
                'keterangan' => 'nullable|string',
                'kampus_id' => 'required|exists:m_kampus,id',
                'status' => 'nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kode.max' => 'Kode tidak boleh lebih dari :max karakter.',
            'nama.required' => 'Nama mata uji harus diisi.',
            'kegiatan_id.required' => 'Kegiatan harus diisi.',
            'kampus_id.required' => 'Kampus harus diisi.',
            'isi_materi.string' => 'Isi materi harus berupa string.',
            'keterangan.string' => 'Keterangan harus berupa string.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }
}

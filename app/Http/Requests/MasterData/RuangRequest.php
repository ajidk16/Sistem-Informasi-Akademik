<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class RuangRequest extends FormRequest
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
            $rules['kode'] = 'required|string|max:255|unique:m_ruang,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_ruang,nama';
            $rules['kampus_id'] = 'required|integer|exists:m_kampus,id';
            $rules['lantai'] = 'nullable|integer';
            $rules['untuk_kuliah'] = 'required|boolean';
            $rules['kapasitas'] = 'required|integer|min:0';
            $rules['kapasitas_ujian'] = 'required|integer|min:0';
            $rules['jumlah_kolom_ujian'] = 'required|integer';
            $rules['usm'] = 'required|boolean';
            $rules['keterangan'] = 'nullable|string';
            $rules['status'] = 'required|in:aktif,nonaktif';
            $rules['prodi_id'] = 'array|nullable';
            $rules['prodi_id.*'] = 'integer|exists:m_prodi,id';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('ruang') ? $this->route('ruang')->id : $this->id ?? null;
            $rules['kode'] = 'required|string|max:255|unique:m_ruang,kode,'.$id;
            $rules['nama'] = 'required|string|max:255|unique:m_ruang,nama,'.$id;
            $rules['kampus_id'] = 'required|integer|exists:m_kampus,id';
            $rules['lantai'] = 'nullable|integer';
            $rules['untuk_kuliah'] = 'required|boolean';
            $rules['kapasitas'] = 'required|integer|min:0';
            $rules['kapasitas_ujian'] = 'required|integer|min:0';
            $rules['jumlah_kolom_ujian'] = 'required|integer';
            $rules['usm'] = 'required|boolean';
            $rules['keterangan'] = 'nullable|string';
            $rules['status'] = 'required|in:aktif,nonaktif';
            $rules['prodi_id'] = 'array|nullable';
            $rules['prodi_id.*'] = 'integer|exists:m_prodi,id';
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode ruang harus diisi.',
            'kode.unique' => 'Kode ruang sudah digunakan.',
            'kode.max' => 'Kode ruang maksimal 10 karakter.',
            'nama.required' => 'Nama ruang harus diisi.',
            'nama.max' => 'Nama ruang maksimal 255 karakter.',
        ];
    }
}

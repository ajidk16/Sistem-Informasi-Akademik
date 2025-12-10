<?php

namespace App\Http\Requests\Prodi\KegiatanAkademik;

use Illuminate\Foundation\Http\FormRequest;

class ProdiKelompokRequest extends FormRequest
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
                'kegiatan_id' => 'required',
                'kampus_id' => 'required',
                'tahun_id' => 'required',
                'nama' => 'required|string|max:255',
                'kapasitas_min' => 'required|integer|min:0',
                'kapasitas_max' => 'required|integer|min:0',
                'status' => 'boolean',
            ];
        } elseif ($method === 'PUT') {
            $rules = [
                'kegiatan_id' => 'required',
                'kampus_id' => 'required',
                'tahun_id' => 'required',
                'nama' => 'required|string|max:255',
                'kapasitas_min' => 'required|integer|min:0',
                'kapasitas_max' => 'required|integer|min:0',
                'status' => 'boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'nama.required' => 'Nama kelompok wajib diisi.',
            'kegiatan_id.required' => 'Kegiatan wajib diisi.',
            'kampus_id.required' => 'Kampus wajib diisi.',
            'tahun_id.required' => 'Tahun wajib diisi.',
            'nama.required' => 'Nama wajib diisi.',
            'kapasitas_min.required' => 'Kapasitas min wajib diisi.',
            'kapasitas_max.required' => 'Kapasitas max wajib diisi.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }
}

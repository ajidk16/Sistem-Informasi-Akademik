<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class JenisMKRequest extends FormRequest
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
        $rules = [
            'urutan' => ['required', 'integer', 'min:0'],
            'singkatan' => ['required', 'string', 'max:10'],
            'nama' => ['required', 'string', 'max:255'],
            'nama_inggris' => ['required', 'string', 'max:255'],
            'prodi_id' => ['required', 'integer', 'exists:m_prodi,id'],
            'status' => ['required', 'boolean'],
        ];

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'urutan.required' => 'Urutan tampilan harus diisi.',
            'urutan.integer' => 'Urutan tampilan harus berupa angka.',
            'urutan.min' => 'Urutan tampilan tidak boleh kurang dari 0.',
            'singkatan.required' => 'Singkatan harus diisi.',
            'singkatan.unique' => 'Singkatan sudah digunakan.',
            'singkatan.max' => 'Singkatan tidak boleh lebih dari 10 karakter.',
            'nama.required' => 'Jenis matakuliah harus diisi.',
            'nama.max' => 'Jenis matakuliah tidak boleh lebih dari 255 karakter.',
            'nama_inggris.required' => 'Jenis matakuliah (Inggris) harus diisi.',
            'nama_inggris.max' => 'Jenis matakuliah (Inggris) tidak boleh lebih dari 255 karakter.',
            'prodi_id.required' => 'Program studi harus dipilih.',
            'prodi_id.exists' => 'Program studi tidak valid.',
            'status.required' => 'Status harus dipilih.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }
}

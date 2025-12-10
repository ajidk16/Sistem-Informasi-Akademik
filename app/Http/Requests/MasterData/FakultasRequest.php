<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class FakultasRequest extends FormRequest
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
        $method = $this->getMethod();
        if ($method === 'POST') {
            return [
                'kode_fakultas' => 'required|string|max:10|unique:m_fakultas,kode_fakultas',
                'nama_fakultas' => 'required|string|max:255|unique:m_fakultas,nama_fakultas',
                'nama_institusi' => 'required|string|max:255',
                'pejabat_fakultas' => 'required|string|max:100',
                'nama_jabatan' => 'required|string|max:100',
                'status' => 'required|in:aktif,nonaktif',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('fakultas') ? $this->route('fakultas')->id : $this->id ?? null;

            return [
                'kode_fakultas' => 'required|string|max:10|unique:m_fakultas,kode_fakultas,'.$id,
                'nama_fakultas' => 'required|string|max:255|unique:m_fakultas,nama_fakultas,'.$id,
                'nama_institusi' => 'required|string|max:255',

                'pejabat_fakultas' => 'required|string|max:100',
                'nama_jabatan' => 'required|string|max:100',
                'status' => 'required|in:aktif,nonaktif',
            ];
        }

        return [];
    }

    public function messages(): array
    {
        return [
            'kode_fakultas.required' => 'Kode fakultas wajib diisi.',
            'kode_fakultas.unique' => 'Kode fakultas sudah digunakan.',
            'kode_fakultas.max' => 'Kode maksimal 10 karakter.',
            'nama_fakultas.required' => 'Nama fakultas wajib diisi.',
            'nama_fakultas.unique' => 'Nama fakultas sudah digunakan.',
            'nama_fakultas.max' => 'Nama maksimal 255 karakter.',
            'nama_institusi.required' => 'Nama Institusi wajib diisi.',
            'pejabat_fakultas.required' => 'Pejabat fakultas wajib diisi.',
            'pejabat_fakultas.max' => 'Pejabat fakultas maksimal 100 karakter.',
            'nama_jabatan.required' => 'Nama jabatan wajib diisi.',
            'nama_jabatan.max' => 'Nama jabatan maksimal 100 karakter.',
            'status.required' => 'Status wajib diisi.',
            'status.in' => 'Status harus aktif atau nonaktif.',
        ];
    }
}

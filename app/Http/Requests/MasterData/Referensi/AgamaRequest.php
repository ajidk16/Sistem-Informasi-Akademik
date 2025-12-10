<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class AgamaRequest extends FormRequest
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
            $rules['kode'] = 'required|string|max:255|unique:m_agama,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_agama,nama';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules['kode'] = 'required';
            $rules['nama'] = 'required';
            $rules['status'] = 'required|in:aktif,nonaktif';
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode agama harus diisi.',
            'kode.max' => 'Kode agama maksimal 255 karakter.',
            'kode.unique' => 'Kode agama sudah digunakan.',
            'nama.required' => 'Nama agama harus diisi.',
            'nama.max' => 'Nama unit organisasi maksimal 255 karakter.',
        ];
    }
}

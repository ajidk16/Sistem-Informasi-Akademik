<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class BiayaStudiRequest extends FormRequest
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
            $rules['kode'] = 'required|max:255|unique:m_referensi_biaya_studi,kode';
            $rules['nama'] = 'required|max:255|unique:m_referensi_biaya_studi,nama';
            $rules['beasiswa'] = 'required';
            $rules['status'] = 'required';

            // $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules['kode'] = 'required';
            $rules['nama'] = 'required';
            $rules['beasiswa'] = 'required';
            $rules['status'] = 'required';
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'kode harus diisi.',
            'kode.unique' => 'kode unique.',
            'nama.required' => 'Nama biaya studi harus diisi.',
            'nama.unique' => 'Nama biaya studi harus unique.',

        ];
    }
}

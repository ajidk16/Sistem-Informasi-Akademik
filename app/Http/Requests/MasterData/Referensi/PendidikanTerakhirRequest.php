<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class PendidikanTerakhirRequest extends FormRequest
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
            $rules['urutan'] = 'required|max:255|unique:m_referensi_pendidikan_terakhir,urutan';
            $rules['nama'] = 'required|max:255|unique:m_referensi_pendidikan_terakhir,nama';
            $rules['status'] = 'required';
            // $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules['urutan'] = 'required';
            $rules['nama'] = 'required';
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
            'urutan.required' => 'urutan harus diisi.',
            'urutan.unique' => 'urutan unique.',
            'nama.required' => 'Nama Pendidikan Terakhir harus diisi.',
            'nama.unique' => 'Nama Pendidikan Terakhir harus unique.',

        ];
    }
}

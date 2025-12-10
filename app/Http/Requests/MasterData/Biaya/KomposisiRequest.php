<?php

namespace App\Http\Requests\MasterData\Biaya;

use Illuminate\Foundation\Http\FormRequest;

class KomposisiRequest extends FormRequest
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
            $rules['nama'] = 'required|string|max:255|unique:m_biaya_komposisi,nama';
            $rules['keterangan'] = 'required|string|max:255';
            $rules['status'] = 'required|in:aktif,nonaktif';

        } elseif ($method === 'PUT' || $method === 'PATCH') {

            $rules['nama'] = 'required|string|max:255';
            $rules['keterangan'] = 'required|string|max:255';
            $rules['status'] = 'required|in:aktif,nonaktif';

        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'nama.required' => 'Kolom name tidak boleh kosong.',
            'keterangan.required' => 'Kolom Keterangan tidak boleh kosong.',
            'nama.unique' => 'Kolom name Komposisi sudah digunakan oleh Komposisi lain.',
        ];
    }
}

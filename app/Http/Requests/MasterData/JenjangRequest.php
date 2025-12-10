<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class JenjangRequest extends FormRequest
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
            $rules['kode'] = 'required|unique:m_jenjang,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_jenjang,nama';
            $rules['status'] = 'required|in:aktif,nonaktif';
            // $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('jenjang') ? $this->route('jenjang')->id : $this->ip_address->id ?? null;
            $rules['kode'] = 'required|string|max:255|unique:m_jenjang,kode,'.$id;
            $rules['nama'] = 'required|unique:m_jenjang,nama,'.$id;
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
            'kode.required' => 'Kode jenjang harus diisi.',
            'kode.unique' => 'Kode jenjang sudah digunakan.',
            'kode.max' => 'Kode jenjang maksimal 10 karakter.',
            'nama.required' => 'Nama jenjang harus diisi.',
            'nama.max' => 'Nama jenjang maksimal 255 karakter.',
        ];
    }
}

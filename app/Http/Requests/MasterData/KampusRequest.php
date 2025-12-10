<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class KampusRequest extends FormRequest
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
            $rules['kode'] = 'required|unique:m_kampus,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_kampus,nama';
            $rules['alamat'] = 'required|string|max:255';
            $rules['kota'] = 'required|string|max:255';
            $rules['phone'] = 'required|string|max:50';
            $rules['fax'] = 'nullable|string|max:50';
            $rules['email'] = 'nullable|email|max:255';
            $rules['website'] = 'nullable|string|max:255';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('kampus') ? $this->route('kampus')->id : $this->id ?? null;
            $rules['kode'] = 'required|string|max:255|unique:m_kampus,kode,'.$id;
            $rules['nama'] = 'required|string|max:255|unique:m_kampus,nama,'.$id;
            $rules['alamat'] = 'required|string|max:255';
            $rules['kota'] = 'required|string|max:255';
            $rules['phone'] = 'required|string|max:50';
            $rules['fax'] = 'nullable|string|max:50';
            $rules['email'] = 'nullable|email|max:255';
            $rules['website'] = 'nullable|string|max:255';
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
            'kode.required' => 'Kode kampus harus diisi.',
            'kode.unique' => 'Kode kampus sudah digunakan.',
            'kode.max' => 'Kode kampus maksimal 10 karakter.',
            'nama.required' => 'Nama kampus harus diisi.',
            'nama.max' => 'Nama kampus maksimal 255 karakter.',
        ];
    }
}

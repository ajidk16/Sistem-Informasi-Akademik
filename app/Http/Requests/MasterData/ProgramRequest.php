<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class ProgramRequest extends FormRequest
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
            $rules['kode'] = 'required|unique:m_program,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_program,nama';
            $rules['status'] = 'required|in:aktif,nonaktif';
            // $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('program') ? $this->route('program')->id : $this->ip_address->id ?? null;
            $rules['kode'] = 'required|string|max:255|unique:m_program,kode,'.$id;
            $rules['nama'] = 'required|unique:m_program,nama,'.$id;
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
            'kode.required' => 'Kode kelompok harus diisi.',
            'kode.unique' => 'Kode kelompok sudah digunakan.',
            'kode.max' => 'Kode kelompok maksimal 10 karakter.',
            'nama.required' => 'Nama kelompok harus diisi.',
            'nama.max' => 'Nama kelompok maksimal 255 karakter.',
        ];
    }
}

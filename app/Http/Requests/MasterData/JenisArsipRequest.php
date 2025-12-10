<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class JenisArsipRequest extends FormRequest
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
            $rules['name'] = 'required|string|max:255|unique:jenis_arsips,name';
            $rules['kode'] = 'required|string|max:255|unique:jenis_arsips,kode';
            $rules['status'] = 'required|in:aktif,nonaktif';

        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('jenis_arsip') ? $this->route('jenis_arsip')->id : $this->jenis_arsip->id ?? null;
            $rules['name'] = 'required|string|max:255|unique:jenis_arsips,name,'.$id;
            $rules['kode'] = 'required|string|max:255|unique:jenis_arsips,kode,'.$id;
            $rules['status'] = 'required|in:aktif,nonaktif';

        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kode.required' => 'Kolom kode tidak boleh kosong.',
            'kode.unique' => 'Kolom kode Jenis Arsip sudah digunakan oleh Arsip lain.',
            'name.required' => 'Kolom name tidak boleh kosong.',
            'name.unique' => 'Kolom name Jenis Arsip sudah digunakan oleh Arsip lain.',
        ];
    }
}

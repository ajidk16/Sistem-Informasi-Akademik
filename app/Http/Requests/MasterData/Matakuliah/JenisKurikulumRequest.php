<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class JenisKurikulumRequest extends FormRequest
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
        $id = $this->id;

        $rules = [
            'kode' => [
                'required',
                'string',
                'max:10',
                $method === 'POST'
                    ? Rule::unique('m_jenis_kurikulum', 'kode')
                    : Rule::unique('m_jenis_kurikulum', 'kode')->ignore($id),
            ],
            'nama' => ['required', 'string', 'max:255'],
            'prodi_id' => [
                'required',
                'integer',

            ],
            'status' => ['boolean'],
        ];

        return $rules;
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode jenis kurikulum wajib diisi.',
            'prodi_id.required' => 'ID program studi wajib diisi.',
            'kode.string' => 'Kode jenis kurikulum harus berupa teks.',
            'kode.max' => 'Kode jenis kurikulum maksimal 10 karakter.',
            'kode.unique' => 'Kode jenis kurikulum sudah ada.',
            'nama.required' => 'Nama jenis kurikulum wajib diisi.',
            'nama.string' => 'Nama jenis kurikulum harus berupa teks.',
            'nama.max' => 'Nama jenis kurikulum maksimal 100 karakter.',
            'nama.unique' => 'Nama jenis kurikulum sudah ada.',
            'status.required' => 'Status wajib diisi.',
            'status.boolean' => 'Status harus berupa true atau false.',
        ];
    }

    /**
     * Get custom attributes for validator errors.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'kode' => 'kode jenis kurikulum',
            'nama' => 'nama jenis kurikulum',
            'status' => 'status',
        ];
    }
}

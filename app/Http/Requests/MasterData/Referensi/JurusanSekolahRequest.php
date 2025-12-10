<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class JurusanSekolahRequest extends FormRequest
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

        $rules['nama'] = 'required';
        $rules['kode'] = 'nullable';
        $rules['bidang_keahlian'] = 'nullable';
        $rules['program_studi'] = 'required';
        $rules['kompetensi'] = 'required';
        $rules['status'] = 'required';

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'nama.required' => 'nama harus diisi.',
            'program_studi.required' => 'bidang keahlian harus diisi.',
            'kompetensi.required' => 'kompetensi harus diisi.',
            'status.required' => 'status harus diisi.',
        ];
    }
}

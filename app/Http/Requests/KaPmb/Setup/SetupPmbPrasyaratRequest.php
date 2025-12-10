<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class SetupPmbPrasyaratRequest extends FormRequest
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
        return [
            'urutan' => ['required', 'integer', 'max:255'],
            'nama' => ['required', 'string', 'max:255'],
            'status_ada_script' => ['required', 'boolean'],
            'script' => ['required', 'string'],
            'status' => ['required', 'boolean'],
            'keterangan' => ['required', 'string'],

        ];
    }

    /**
     * Get custom attributes for validator errors.
     */
    public function messages(): array
    {
        return [
            'urutan.required' => 'Urutan harus diisi',
            'nama.required' => 'Nama harus diisi',
            'status_ada_script.required' => 'Status ada script harus diisi',
            'script.required' => 'Script harus diisi',
            'status.required' => 'Status harus diisi',
            'keterangan.required' => 'Keterangan harus diisi',
        ];
    }
}

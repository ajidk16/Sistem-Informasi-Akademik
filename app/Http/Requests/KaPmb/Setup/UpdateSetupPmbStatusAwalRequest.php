<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSetupPmbStatusAwalRequest extends FormRequest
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
            'kode' => [
                'required',
                'string',
                'max:255',
            ],
            'nama' => ['required', 'string', 'max:255'],
            'catatan' => 'required|string',
            'status' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'kode.required' => 'Kode harus diisi',
            'nama.required' => 'Nama harus diisi',
            'catatan.required' => 'Catatan harus diisi',
            'status.required' => 'Status harus diisi',
        ];
    }
}

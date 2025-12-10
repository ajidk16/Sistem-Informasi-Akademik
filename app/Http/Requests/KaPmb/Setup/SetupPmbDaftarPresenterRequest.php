<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class SetupPmbDaftarPresenterRequest extends FormRequest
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
     */
    public function rules(): array
    {
        return [
            'kode' => 'nullable|string|max:50',
            'nama' => 'nullable|string|max:255',
            'status' => 'nullable|boolean',
            'kampus_id' => 'nullable|integer|exists:m_kampus,id',
        ];
    }

    /**
     * Get custom validation messages.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode presenter wajib diisi.',
            'nama.required' => 'Nama presenter wajib diisi.',
            'status.boolean' => 'Status harus berupa aktif atau nonaktif.',
            'kampus_id.required' => 'Kampus wajib dipilih.',
        ];
    }
}

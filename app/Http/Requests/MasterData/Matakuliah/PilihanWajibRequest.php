<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class PilihanWajibRequest extends FormRequest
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
        $pilihanWajibId = $this->id;
        $rules = [
            'kode' => 'required|string|max:10',
            'nama' => 'required|string|max:255',
            'status_tugas_akhir' => 'boolean',
            'status' => 'boolean',
        ];

        if (in_array($method, ['POST'])) {
            $rules['kode'] .= '|unique:m_pilihan_wajib,kode';
        } elseif (in_array($method, ['PUT', 'PATCH'])) {
            $rules['kode'] .= '|unique:m_pilihan_wajib,kode,'.$pilihanWajibId;
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode pilihan wajib wajib diisi.',
            'kode.unique' => 'Kode pilihan wajib sudah digunakan.',
            'kode.max' => 'Kode pilihan wajib maksimal 10 karakter.',
            'nama.required' => 'Nama pilihan wajib wajib diisi.',
            'nama.max' => 'Nama pilihan wajib maksimal 255 karakter.',
            'status_tugas_akhir.boolean' => 'Status tugas akhir harus berupa boolean.',
            'status.boolean' => 'Status harus berupa boolean.',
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
            'kode' => 'kode',
            'nama' => 'nama',
            'status_tugas_akhir' => 'status tugas akhir',
            'status' => 'status',
        ];
    }
}

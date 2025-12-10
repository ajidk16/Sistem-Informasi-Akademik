<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class MasterMKRequest extends FormRequest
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
        $rules = [
            'kode' => 'required|string|max:20',
            'nama' => 'required|string|max:255',
            'sks_tatapmuka' => 'required|integer|min:0|max:10',
            'sks_praktek' => 'required|integer|min:0|max:10',
            'sks_praktek_lapangan' => 'required|integer|min:0|max:10',
            'sks_simulasi' => 'required|integer|min:0|max:10',
            'total_sks' => 'required|integer|min:0|max:40',
            'na' => 'nullable|string|max:5',
            'status' => 'required|boolean',
        ];

        // For update, make kode unique except for current record
        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['kode'] .= '|unique:m_master_mk,kode,'.$this->id;
        } else {
            $rules['kode'] .= '|unique:m_master_mk,kode';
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
            'kode.required' => 'Kode mata kuliah harus diisi.',
            'kode.string' => 'Kode mata kuliah harus berupa teks.',
            'kode.max' => 'Kode mata kuliah maksimal 20 karakter.',
            'kode.unique' => 'Kode mata kuliah sudah digunakan.',

            'nama.required' => 'Nama mata kuliah harus diisi.',
            'nama.string' => 'Nama mata kuliah harus berupa teks.',
            'nama.max' => 'Nama mata kuliah maksimal 255 karakter.',

            'sks_tatapmuka.required' => 'SKS tatap muka harus diisi.',
            'sks_tatapmuka.integer' => 'SKS tatap muka harus berupa angka.',
            'sks_tatapmuka.min' => 'SKS tatap muka minimal 0.',
            'sks_tatapmuka.max' => 'SKS tatap muka maksimal 10.',

            'sks_praktek.required' => 'SKS praktek harus diisi.',
            'sks_praktek.integer' => 'SKS praktek harus berupa angka.',
            'sks_praktek.min' => 'SKS praktek minimal 0.',
            'sks_praktek.max' => 'SKS praktek maksimal 10.',

            'sks_praktek_lapangan.required' => 'SKS praktek lapangan harus diisi.',
            'sks_praktek_lapangan.integer' => 'SKS praktek lapangan harus berupa angka.',
            'sks_praktek_lapangan.min' => 'SKS praktek lapangan minimal 0.',
            'sks_praktek_lapangan.max' => 'SKS praktek lapangan maksimal 10.',

            'sks_simulasi.required' => 'SKS simulasi harus diisi.',
            'sks_simulasi.integer' => 'SKS simulasi harus berupa angka.',
            'sks_simulasi.min' => 'SKS simulasi minimal 0.',
            'sks_simulasi.max' => 'SKS simulasi maksimal 10.',

            'total_sks.required' => 'Total SKS harus diisi.',
            'total_sks.integer' => 'Total SKS harus berupa angka.',
            'total_sks.min' => 'Total SKS minimal 0.',
            'total_sks.max' => 'Total SKS maksimal 40.',

            'na.string' => 'Nilai akhir harus berupa teks.',
            'na.max' => 'Nilai akhir maksimal 5 karakter.',

            'status.required' => 'Status harus dipilih.',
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
            'kode' => 'kode mata kuliah',
            'nama' => 'nama mata kuliah',
            'sks_tatapmuka' => 'SKS tatap muka',
            'sks_praktek' => 'SKS praktek',
            'sks_praktek_lapangan' => 'SKS praktek lapangan',
            'sks_simulasi' => 'SKS simulasi',
            'total_sks' => 'total SKS',
            'na' => 'nilai akhir',
            'status' => 'status',
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Ensure boolean conversion for status
        if ($this->has('status')) {
            $this->merge([
                'status' => filter_var($this->status, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE) ?? false,
            ]);
        }

        // Auto-calculate total_sks if not provided or ensure consistency
        $total = ($this->sks_tatapmuka ?? 0) +
                 ($this->sks_praktek ?? 0) +
                 ($this->sks_praktek_lapangan ?? 0) +
                 ($this->sks_simulasi ?? 0);

        $this->merge([
            'total_sks' => $total,
        ]);
    }
}

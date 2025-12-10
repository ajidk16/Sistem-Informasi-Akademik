<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class NilaiRequest extends FormRequest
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
            'nilai' => 'required|string|max:20',
            'bobot' => 'required',
            'nilai_min' => 'required',
            'nilai_max' => 'required',
            'lulus' => 'required|boolean',
            'hitung_ipk' => 'required|boolean',
            'remedial' => 'required|boolean',
            'keterangan' => 'nullable|string|max:255',
            'status' => 'required|boolean',
        ];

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
            'nilai.required' => 'Nilai harus diisi.',

            'bobot.required' => 'Bobot harus diisi.',

            'nilai_min.required' => 'Nilai minimum harus diisi.',

            'nilai_max.required' => 'Nilai maksimum harus diisi.',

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

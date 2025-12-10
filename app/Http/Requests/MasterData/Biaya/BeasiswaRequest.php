<?php

namespace App\Http\Requests\MasterData\Biaya;

use Illuminate\Foundation\Http\FormRequest;

class BeasiswaRequest extends FormRequest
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

        $rules = [
            'grade_ipk' => 'required|string|max:10',
            'ipk_min' => 'required|numeric|min:0|max:4',
            'ipk_max' => 'required|numeric|min:0|max:4|gte:ipk_min',
            'sks_min' => 'required|integer|min:0',
            'keterangan' => 'nullable|string|max:500',
            'status' => 'required|integer|in:0,1',
        ];

        if ($method === 'POST') {
            // Add unique validation for grade_ipk on create
            $rules['grade_ipk'] .= '|unique:m_biaya_beasiswa,grade_ipk';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            // Add unique validation for grade_ipk on update, excluding current record
            $beasiswaId = $this->route('beasiswa') ? $this->route('beasiswa')->id : null;
            $rules['grade_ipk'] .= '|unique:m_biaya_beasiswa,grade_ipk,'.$beasiswaId;
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'grade_ipk.required' => 'Kolom grade IPK tidak boleh kosong.',
            'grade_ipk.string' => 'Kolom grade IPK harus berupa teks.',
            'grade_ipk.max' => 'Kolom grade IPK maksimal 10 karakter.',
            'grade_ipk.unique' => 'Grade IPK sudah digunakan.',

            'ipk_min.required' => 'Kolom IPK minimum tidak boleh kosong.',
            'ipk_min.numeric' => 'Kolom IPK minimum harus berupa angka.',
            'ipk_min.min' => 'Kolom IPK minimum tidak boleh kurang dari 0.',
            'ipk_min.max' => 'Kolom IPK minimum tidak boleh lebih dari 4.',

            'ipk_max.required' => 'Kolom IPK maksimum tidak boleh kosong.',
            'ipk_max.numeric' => 'Kolom IPK maksimum harus berupa angka.',
            'ipk_max.min' => 'Kolom IPK maksimum tidak boleh kurang dari 0.',
            'ipk_max.max' => 'Kolom IPK maksimum tidak boleh lebih dari 4.',
            'ipk_max.gte' => 'Kolom IPK maksimum harus lebih besar atau sama dengan IPK minimum.',

            'sks_min.required' => 'Kolom SKS minimum tidak boleh kosong.',
            'sks_min.integer' => 'Kolom SKS minimum harus berupa angka.',
            'sks_min.min' => 'Kolom SKS minimum tidak boleh kurang dari 0.',

            'keterangan.string' => 'Kolom keterangan harus berupa teks.',
            'keterangan.max' => 'Kolom keterangan maksimal 500 karakter.',

            'status.required' => 'Kolom status tidak boleh kosong.',
            'status.integer' => 'Kolom status harus berupa angka.',
            'status.in' => 'Kolom status harus 0 (Tidak Aktif) atau 1 (Aktif).',
        ];
    }

    /**
     * Get validated data with default values for store operation
     */
    public function getValidatedDataForStore(): array
    {
        $data = $this->validated();

        return array_merge($data, [
            'created_by' => auth()->id(),
        ]);
    }

    /**
     * Get validated data with default values for update operation
     */
    public function getValidatedDataForUpdate(): array
    {
        $data = $this->validated();

        return array_merge($data, [
            'updated_by' => auth()->id(),
        ]);
    }
}

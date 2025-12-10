<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class SetupPmbGradeRequest extends FormRequest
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
            $rules = [
                'kode' => 'required|string|max:255|unique:m_setup_pmb_grade,kode',
                'grade' => 'required|string|max:255',
                'nilai_ujian_minimum' => 'required|numeric|min:0',
                'nilai_ujian_maximum' => 'required|numeric|gt:nilai_ujian_minimum',
                'catatan' => 'nullable|string',
                'status' => 'nullable|boolean',
            ];
        } else {
            $rules = [
                'kode' => 'nullable|string|max:255',
                'grade' => 'required|string|max:255',
                'nilai_ujian_minimum' => 'required|numeric|min:0',
                'nilai_ujian_maximum' => 'required|numeric|gt:nilai_ujian_minimum',
                'catatan' => 'nullable|string',
                'status' => 'nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kode.required' => 'Kode harus diisi',
            'kode.unique' => 'Kode sudah ada',
            'grade.required' => 'Grade harus diisi',
            'nilai_ujian_minimum.required' => 'Nilai ujian minimum harus diisi',
            'nilai_ujian_maximum.required' => 'Nilai ujian maksimum harus diisi',
            'status.required' => 'Status harus diisi',
        ];
    }
}

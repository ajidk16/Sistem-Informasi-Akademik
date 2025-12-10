<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class RekeningRequest extends FormRequest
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
            $rules['kode'] = 'required|string|max:255|unique:m_rekening,kode';
            $rules['nama_rekening'] = 'required|string|max:255';
            $rules['nomor_rekening'] = 'required|string|max:255|unique:m_rekening,nomor_rekening';
            $rules['bank'] = 'required|string|max:255';
            $rules['cabang'] = 'required|string|max:255';
            // $rules['kampus_id'] = 'required|integer|exists:kampus,id';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('rekening') ? $this->route('rekening')->id : $this->rekening->id ?? null;
            $rules['kode'] = 'required|string|max:255|unique:m_rekening,kode,'.$id;
            $rules['nama_rekening'] = 'required|string|max:255';
            $rules['nomor_rekening'] = 'required|string|max:255|unique:m_rekening,nomor_rekening,'.$id;
            $rules['bank'] = 'required|string|max:255';
            $rules['cabang'] = 'required|string|max:255';
            // $rules['kampus_id'] = 'required|integer|exists:kampus,id';
            $rules['status'] = 'required|in:aktif,nonaktif';
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kode.required' => 'Kolom kode tidak boleh kosong.',
            'kode.unique' => 'Kolom kode sudah digunakan.',
            'nama_rekening.required' => 'Kolom nama rekening tidak boleh kosong.',
            'nomor_rekening.required' => 'Kolom nomor rekening tidak boleh kosong.',
            'nomor_rekening.unique' => 'Nomor rekening sudah digunakan.',
            'bank.required' => 'Kolom nama bank tidak boleh kosong.',
            'cabang.required' => 'Kolom cabang tidak boleh kosong.',
            // 'kampus_id.required' => 'Kolom kampus harus diisi.',
            // 'kampus_id.exists' => 'Kampus tidak valid.',
            'status.required' => 'Status harus diisi.',
            'status.in' => 'Status harus aktif atau nonaktif.',
        ];
    }
}

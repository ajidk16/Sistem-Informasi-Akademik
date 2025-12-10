<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class PosisiPegawaiRequest extends FormRequest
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
            $rules['kode'] = 'required|string|max:255|unique:m_posisi_pegawai,kode';
            $rules['nama'] = 'required|string|max:255|unique:m_posisi_pegawai,nama';
            $rules['def'] = 'required|in:N,Y';
            $rules['honor_mengajar'] = 'required|in:N,Y';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules['kode'] = 'required';
            $rules['nama'] = 'required';
            $rules['def'] = 'required|in:N,Y';
            $rules['honor_mengajar'] = 'required|in:N,Y';
            $rules['status'] = 'required|in:aktif,nonaktif';
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode Posisi Pegawai harus diisi.',
            'kode.max' => 'Kode posisi pegawai maksimal 255 karakter.',
            'kode.unique' => 'Kode posisi pegawai sudah digunakan.',
            'nama.required' => 'Nama Jenis Pegawai harus diisi.',
            'nama.max' => 'Nama unit organisasi maksimal 255 karakter.',
        ];
    }
}

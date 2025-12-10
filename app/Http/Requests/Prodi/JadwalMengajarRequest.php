<?php

namespace App\Http\Requests\Prodi;

use Illuminate\Foundation\Http\FormRequest;

class JadwalMengajarRequest extends FormRequest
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
                'tahun_akademik_id' => 'nullable',
                'jadwal_kuliah_id' => 'nullable',
                'pertemuan' => 'required|integer',
                'dosen_id' => 'required',
                'tanggal' => 'required|date',
                'jam_mulai' => 'required|date_format:H:i',
                'jam_selesai' => 'required|date_format:H:i',
                'bentuk_kegiatan' => 'nullable|string',
                'catatan' => 'nullable|string|max:255',
                'token' => 'nullable|string',
                'qrcode' => 'nullable|string|max:255',
                'honor_dosen_id' => 'nullable|exists:m_honor_dosen,id',
                'sks_honor' => 'nullable|integer',
                'tunjangan_sks' => 'nullable|integer',
                'tunjangan_transport' => 'nullable|integer',
                'tunjangan_tetap' => 'nullable|integer',
                'status' => 'nullable|integer',
                'deleted_at' => 'nullable|date',
                'status_kelompok' => 'nullable|boolean',
                'created_by' => 'nullable|exists:users,id',
                'updated_by' => 'nullable|exists:users,id',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules = [
                'tahun_akademik_id' => 'required',
                'jadwal_kuliah_id' => 'required',
                'pertemuan' => 'required|integer',
                'dosen_id' => 'required',
                'tanggal' => 'required|date',
                'jam_mulai' => 'required|date_format:H:i',
                'jam_selesai' => 'required|date_format:H:i',
                'bentuk_kegiatan' => 'nullable|string',
                'catatan' => 'nullable|string|max:255',
                'token' => 'nullable|string',
                'qrcode' => 'nullable|string|max:255',
                'honor_dosen_id' => 'nullable|exists:m_honor_dosen,id',
                'sks_honor' => 'nullable|integer',
                'tunjangan_sks' => 'nullable|integer',
                'tunjangan_transport' => 'nullable|integer',
                'tunjangan_tetap' => 'nullable|integer',
                'status' => 'nullable|integer',
                'deleted_at' => 'nullable|date',
                'status_kelompok' => 'nullable|boolean',
                'created_by' => 'nullable|exists:users,id',
                'updated_by' => 'nullable|exists:users,id',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'tahun_akademik_id.required' => 'Tahun akademik harus diisi.',
            'jadwal_kuliah_id.required' => 'Jadwal kuliah harus diisi.',
            'pertemuan.required' => 'Pertemuan harus diisi.',
            'dosen_id.required' => 'Dosen harus diisi.',
            'tanggal.required' => 'Tanggal harus diisi.',
            'jam_mulai.required' => 'Jam mulai harus diisi.',
            'jam_selesai.required' => 'Jam selesai harus diisi.',
            'bentuk_kegiatan.required' => 'Bentuk kegiatan harus diisi.',
            'catatan.max' => 'Catatan tidak boleh lebih dari 255 karakter.',
            'token.max' => 'Token tidak boleh lebih dari 64 karakter.',
            'qrcode.max' => 'QR Code tidak boleh lebih dari 255 karakter.',
            'honor_dosen_id.exists' => 'Honor dosen tidak valid.',
            'created_by.exists' => 'Created by tidak valid.',
            'updated_by.exists' => 'Updated by tidak valid.',
        ];
    }
}

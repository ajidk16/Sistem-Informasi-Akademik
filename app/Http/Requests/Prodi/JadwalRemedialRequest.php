<?php

namespace App\Http\Requests\Prodi;

use Illuminate\Foundation\Http\FormRequest;

class JadwalRemedialRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'tahun_akademik_id' => ['required', 'exists:m_tahun_akademik,id'],
            'kampus_id' => ['required', 'exists:m_kampus,id'],
            'prodi_id' => ['required', 'exists:m_prodi,id'],
            'program_id' => ['required', 'exists:m_program,id'],
            'kurikulum_id' => ['required', 'exists:m_kurikulum,id'],
            'kelas_id' => ['required', 'exists:m_kelas,id'],
            'mk_id' => ['required', 'exists:m_matakuliah,id'],
            'sks' => ['required', 'integer', 'min:1', 'max:10'],
            'dosen_id' => ['required', 'exists:users,id'],
            'tanggal_mulai' => ['required', 'date'],
            'tanggal_selesai' => ['required', 'date', 'after_or_equal:tanggal_mulai'],
            'hari_id' => ['required', 'exists:m_hari,id'],
            'rencana_kehadiran' => ['nullable', 'integer', 'min:0'],
            'maksimum_absen' => ['nullable', 'integer', 'min:0'],
            'ada_biaya' => ['boolean'],
            'biaya' => ['nullable', 'numeric', 'min:0'],
            'nama_biaya' => ['nullable', 'string', 'max:255'],
            'keterangan' => ['nullable', 'string'],
            'status' => ['boolean'],
            'items' => ['nullable', 'array'],
        ];
    }

    public function messages(): array
    {
        return [
            'tahun_akademik_id.required' => 'Tahun akademik wajib dipilih.',
            'tahun_akademik_id.exists' => 'Tahun akademik tidak valid.',
            'kampus_id.required' => 'Kampus wajib dipilih.',
            'kampus_id.exists' => 'Kampus tidak valid.',
            'prodi_id.required' => 'Program studi wajib dipilih.',
            'prodi_id.exists' => 'Program studi tidak valid.',
            'program_id.required' => 'Program wajib dipilih.',
            'program_id.exists' => 'Program tidak valid.',
            'kurikulum_id.exists' => 'Kurikulum tidak valid.',
            'kelas_id.exists' => 'Kelas tidak valid.',
            'mk_id.required' => 'Mata kuliah wajib dipilih.',
            'mk_id.exists' => 'Mata kuliah tidak valid.',
            'sks.required' => 'SKS wajib diisi.',
            'sks.integer' => 'SKS harus berupa angka.',
            'sks.min' => 'SKS minimal 1.',
            'sks.max' => 'SKS maksimal 10.',
            'tanggal_mulai.required' => 'Tanggal mulai wajib diisi.',
            'tanggal_mulai.date' => 'Format tanggal mulai tidak valid.',
            'tanggal_selesai.required' => 'Tanggal selesai wajib diisi.',
            'tanggal_selesai.date' => 'Format tanggal selesai tidak valid.',
            'tanggal_selesai.after_or_equal' => 'Tanggal selesai harus setelah atau sama dengan tanggal mulai.',
            'hari_id.required' => 'Hari wajib dipilih.',
            'hari_id.exists' => 'Hari tidak valid.',
            'rencana_kehadiran.required' => 'Rencana kehadiran dosen wajib diisi.',
            'rencana_kehadiran.integer' => 'Rencana kehadiran dosen harus berupa angka.',
            'rencana_kehadiran.min' => 'Rencana kehadiran dosen minimal 0.',
            'maksimum_absen.required' => 'Maksimum absen wajib diisi.',
            'maksimum_absen.integer' => 'Maksimum absen harus berupa angka.',
            'maksimum_absen.min' => 'Maksimum absen minimal 0.',
            'biaya.numeric' => 'Biaya harus berupa angka.',
            'biaya.min' => 'Biaya minimal 0.',
            'nama_biaya.max' => 'Nama biaya maksimal 255 karakter.',
        ];
    }
}

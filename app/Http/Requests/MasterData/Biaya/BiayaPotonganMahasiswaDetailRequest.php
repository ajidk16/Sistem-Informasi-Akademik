<?php

namespace App\Http\Requests\MasterData\Biaya;

use Illuminate\Foundation\Http\FormRequest;

class BiayaPotonganMahasiswaDetailRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'm_biaya_potongan_id' => 'nullable|exists:m_biaya_potongan,id',
            'm_biaya_potongan_mahasiswa_id' => 'required|exists:m_biaya_potongan_mahasiswa,id',
            'tambahan_nama' => 'nullable|string|max:255',
            'jenis' => 'required|integer',
            'prioritas' => 'integer',
            'jumlah' => 'integer',
            'nominal' => 'integer',
            'kali_sesi' => 'integer',
            'per_sesi' => 'integer',
            'mulai_sesi' => 'integer',
            'otomatis' => 'boolean',
            'per_matakuliah' => 'boolean',
            'konversi' => 'boolean',
            'per_sks' => 'boolean',
            'per_lab' => 'boolean',
            'remedial' => 'boolean',
            'praktek_kerja' => 'boolean',
            'semester_pendek' => 'boolean',
            'saat_id' => 'integer',
            'grade_nilai' => 'boolean',
            'grade_ipk' => 'boolean',
            'status_kelompok' => 'boolean',
            'script' => 'nullable|boolean',
            'script_text' => 'nullable|string|max:255',
            'status_awal_id' => 'required|max:255',
            'status_mahasiswa_id' => 'nullable|max:255',
            'status_potongan_id' => 'nullable|max:255',
            'status_kelompok_id' => 'required|max:255',
            'grade_nilai_id' => 'nullable|max:255',
            'created_by' => 'nullable|integer',
            'updated_by' => 'nullable|integer',
        ];
    }

    public function messages()
    {
        return [
            'm_biaya_potongan_id.required' => 'Biaya potongan wajib diisi.',
            'm_biaya_potongan_id.exists' => 'Biaya potongan tidak ditemukan.',
            'm_biaya_potongan_mahasiswa_id.required' => 'Mahasiswa wajib diisi.',
            'm_biaya_potongan_mahasiswa_id.exists' => 'Mahasiswa tidak ditemukan.',
            'tambahan_nama.string' => 'Tambahan nama harus berupa teks.',
            'tambahan_nama.max' => 'Tambahan nama maksimal 255 karakter.',
            'jenis.required' => 'Jenis wajib diisi.',
            'jenis.integer' => 'Jenis harus berupa angka.',
            'prioritas.integer' => 'Prioritas harus berupa angka.',
            'jumlah.integer' => 'Jumlah harus berupa angka.',
            'nominal.integer' => 'Nominal harus berupa angka.',
            'kali_sesi.integer' => 'Kali sesi harus berupa angka.',
            'per_sesi.integer' => 'Per sesi harus berupa angka.',
            'mulai_sesi.integer' => 'Mulai sesi harus berupa angka.',
            'otomatis.boolean' => 'Otomatis harus berupa true atau false.',
            'per_matakuliah.boolean' => 'Per matakuliah harus berupa true atau false.',
            'konversi.boolean' => 'Konversi harus berupa true atau false.',
            'per_sks.boolean' => 'Per SKS harus berupa true atau false.',
            'per_lab.boolean' => 'Per lab harus berupa true atau false.',
            'remedial.boolean' => 'Remedial harus berupa true atau false.',
            'praktek_kerja.boolean' => 'Praktek kerja harus berupa true atau false.',
            'semester_pendek.boolean' => 'Semester pendek harus berupa true atau false.',
            'saat_id.integer' => 'Saat ID harus berupa angka.',
            'grade_nilai.boolean' => 'Grade nilai harus berupa true atau false.',
            'grade_ipk.boolean' => 'Grade IPK harus berupa true atau false.',
            'status_kelompok.boolean' => 'Status kelompok harus berupa true atau false.',
            'script.boolean' => 'Script harus berupa true atau false.',
            'script_text.string' => 'Script text harus berupa teks.',
            'script_text.max' => 'Script text maksimal 255 karakter.',
            // 'status_awal_id.string' => 'Status awal harus berupa teks.',
            // 'status_awal_id.max' => 'Status awal maksimal 255 karakter.',
            // 'status_mahasiswa_id.string' => 'Status mahasiswa harus berupa teks.',
            // 'status_mahasiswa_id.max' => 'Status mahasiswa maksimal 255 karakter.',
            // 'status_potongan_id.string' => 'Status potongan harus berupa teks.',
            // 'status_potongan_id.max' => 'Status potongan maksimal 255 karakter.',
            // 'status_kelompok_id.string' => 'Status kelompok harus berupa teks.',
            // 'status_kelompok_id.max' => 'Status kelompok maksimal 255 karakter.',
            // 'grade_nilai_id.string' => 'Grade nilai harus berupa teks.',
            // 'grade_nilai_id.max' => 'Grade nilai maksimal 255 karakter.',
            'created_by.integer' => 'Created by harus berupa angka.',
            'updated_by.integer' => 'Updated by harus berupa angka.',
        ];
    }
}

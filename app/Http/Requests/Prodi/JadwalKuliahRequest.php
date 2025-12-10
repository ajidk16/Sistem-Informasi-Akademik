<?php

namespace App\Http\Requests\Prodi;

use Illuminate\Foundation\Http\FormRequest;

class JadwalKuliahRequest extends FormRequest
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
                'fakultas_id' => 'nullable|string',
                'tahun_akademik_id' => 'nullable|string',
                'kurikulum_id' => 'nullable|string',
                'prodi_id' => 'nullable|string',
                'program_id' => 'nullable|string',
                'kampus_id' => 'nullable|string',
                'kelas_id' => 'required|string',
                'lingkup_kelas_id' => 'required|string',
                'mode_kuliah_id' => 'required|string',
                'matakuliah_id' => 'required|string',
                'jenis_jadwal_id' => 'nullable|string',
                'ruang_id' => 'required|string',
                'dosen_id' => 'required|string',
                'hari_id' => 'required|string',
                'kapasitas' => 'required|integer|min:1',
                // 'mk_kode' => 'string|max:20',
                // 'nama' => 'string|max:255',
                'tanggal.from' => 'date',
                'tanggal.to' => 'date',
                'tanggal_uts.from' => 'date',
                'tanggal_uts.to' => 'date',
                'tanggal_uas.from' => 'date',
                'tanggal_uas.to' => 'date',
                'jam_mulai' => 'date_format:H:i',
                'jam_selesai' => 'date_format:H:i|after:jam_mulai',
                'tanggal_mulai' => 'date',
                'tanggal_selesai' => 'date|after_or_equal:tanggal_mulai',
                'sks' => 'required|integer|min:1',
                'rencana_kehadiran' => 'required|integer|min:0',
                'kehadiran' => 'nullable|integer|min:0',
                'kehadiran_min' => 'required|integer|min:0',
                'kehadiran_max' => 'required|integer|min:0|gte:kehadiran_min',
                'jumlah_mahasiswa' => 'nullable|integer|min:0',
                'biaya_khusus' => 'nullable|boolean',
                'biaya' => 'nullable|numeric|min:0',
                'nama_biaya' => 'nullable|string|max:255',
                'final_dosen' => 'nullable|boolean',
                'ada_response' => 'nullable|boolean',
                'tampilkan_jadwal' => 'nullable|boolean',
                'final' => 'nullable|boolean',
                'remedial_her' => 'nullable|boolean',
                'nonaktif_jadwal' => 'nullable|boolean',
                'status' => 'nullable|boolean',
            ];
        } else {
            $rules = [
                'fakultas_id' => 'nullable|string',
                'tahun_akademik_id' => 'nullable|string',
                'kurikulum_id' => 'nullable|string',
                'prodi_id' => 'nullable|string',
                'program_id' => 'nullable|string',
                'kampus_id' => 'nullable|string',
                'kelas_id' => 'nullable|string',
                'lingkup_kelas_id' => 'nullable|string',
                'mode_kuliah_id' => 'nullable|string',
                'matakuliah_id' => 'nullable|string',
                'jenis_jadwal_id' => 'nullable|string',
                'ruang_id' => 'nullable|string',
                'dosen_id' => 'nullable|string',
                'hari_id' => 'nullable|string',
                'kapasitas' => 'nullable|integer|min:1',
                // 'mk_kode' => 'nullable|string|max:20',
                // 'nama' => 'nullable|string|max:255',
                'tanggal.from' => 'date',
                'tanggal.to' => 'date',
                'tanggal_uts.from' => 'date',
                'tanggal_uts.to' => 'date',
                'tanggal_uas.from' => 'date',
                'tanggal_uas.to' => 'date',
                'jam_mulai' => 'nullable|date_format:H:i',
                'jam_selesai' => 'nullable|date_format:H:i|after:jam_mulai',
                'tanggal_mulai' => 'nullable|date',
                'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai',
                'sks' => 'required|integer|min:1',
                'rencana_kehadiran' => 'required|integer|min:0',
                'kehadiran' => 'nullable|integer|min:0',
                'kehadiran_min' => 'required|integer|min:0',
                'kehadiran_max' => 'required|integer|min:0|gte:kehadiran_min',
                'jumlah_mahasiswa' => 'nullable|integer|min:0',
                'biaya_khusus' => 'nullable|boolean',
                'biaya' => 'nullable|numeric|min:0',
                'nama_biaya' => 'nullable|string|max:255',
                'final_dosen' => 'nullable|boolean',
                'ada_response' => 'nullable|boolean',
                'tampilkan_jadwal' => 'nullable|boolean',
                'final' => 'nullable|boolean',
                'remedial_her' => 'nullable|boolean',
                'nonaktif_jadwal' => 'nullable|boolean',
                'status' => 'nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'fakultas_id.string' => 'Fakultas ID harus berupa string.',
            'tahun_akademik_id.string' => 'Tahun Akademik ID harus berupa string.',
            'kurikulum_id.string' => 'Kurikulum ID harus berupa string.',
            'prodi_id.string' => 'Prodi ID harus berupa string.',
            'program_id.string' => 'Program ID harus berupa string.',
            'kampus_id.string' => 'Kampus ID harus berupa string.',
            'kelas_id.string' => 'Kelas ID harus berupa string.',
            'lingkup_kelas_id.string' => 'Lingkup Kelas ID harus berupa string.',
            'mode_kuliah_id.string' => 'Mode Kuliah ID harus berupa string.',
            'matakuliah_id.string' => 'Mata Kuliah ID harus berupa string.',
            'jenis_jadwal_id.string' => 'Jenis Jadwal ID harus berupa string.',
            'ruang_id.string' => 'Ruang ID harus berupa string.',
            'dosen_id.string' => 'Dosen ID harus berupa string.',
            'hari_id.string' => 'Hari ID harus berupa string.',
            'kapasitas.required' => 'Kapasitas harus diisi.',
            'kapasitas.integer' => 'Kapasitas harus berupa angka.',
            'kapasitas.min' => 'Kapasitas harus minimal 1.',
            // 'mk_kode.string' => 'Mata Kuliah Kode harus berupa string.',
            // 'mk_kode.max' => 'Mata Kuliah Kode maksimal 20 karakter.',
            // 'nama.required' => 'Nama harus diisi.',
            // 'nama.string' => 'Nama harus berupa string.',
            'nama.max' => 'Nama maksimal 255 karakter.',
            'jam_mulai.required' => 'Jam Mulai harus diisi.',
            'jam_mulai.date_format' => 'Jam Mulai harus dalam format H:i.',
            'jam_selesai.required' => 'Jam Selesai harus diisi.',
            'jam_selesai.date_format' => 'Jam Selesai harus dalam format H:i.',
            'jam_selesai.after' => 'Jam Selesai harus setelah Jam Mulai.',
            'tanggal_mulai.required' => 'Tanggal Mulai harus diisi.',
            'tanggal_mulai.date' => 'Tanggal Mulai harus berupa tanggal.',
            'tanggal_selesai.required' => 'Tanggal Selesai harus diisi.',
            'tanggal_selesai.date' => 'Tanggal Selesai harus berupa tanggal.',
            'tanggal_selesai.after_or_equal' => 'Tanggal Selesai harus setelah atau sama dengan Tanggal Mulai.',
            'sks.required' => 'SKS harus diisi.',
            'sks.integer' => 'SKS harus berupa angka.',
            'sks.min' => 'SKS harus minimal 1.',
            'sks.max' => 'SKS maksimal 6.',
            'rencana_kehadiran.required' => 'Rencana Kehadiran harus diisi.',
            'rencana_kehadiran.integer' => 'Rencana Kehadiran harus berupa angka.',
            'rencana_kehadiran.min' => 'Rencana Kehadiran minimal 0.',
            'kehadiran.integer' => 'Kehadiran harus berupa angka.',
            'kehadiran.min' => 'Kehadiran minimal 0.',
            'kehadiran_min.required' => 'Kehadiran Minimal harus diisi.',
            'kehadiran_min.integer' => 'Kehadiran Minimal harus berupa angka.',
            'kehadiran_min.min' => 'Kehadiran Minimal minimal 0.',
            'kehadiran_max.required' => 'Kehadiran Maksimal harus diisi.',
            'kehadiran_max.integer' => 'Kehadiran Maksimal harus berupa angka.',
            'kehadiran_max.min' => 'Kehadiran Maksimal minimal 0.',
            'kehadiran_max.gte' => 'Kehadiran Maksimal harus lebih besar atau sama dengan Kehadiran Minimal.',
            'jumlah_mahasiswa.integer' => 'Jumlah Mahasiswa harus berupa angka.',
            'jumlah_mahasiswa.min' => 'Jumlah Mahasiswa minimal 0.',
            'biaya_khusus.boolean' => 'Biaya Khusus harus berupa boolean.',
            'biaya.numeric' => 'Biaya harus berupa angka.',
            'biaya.min' => 'Biaya minimal 0.',
            'nama_biaya.string' => 'Nama Biaya harus berupa string.',
            'nama_biaya.max' => 'Nama Biaya maksimal 255 karakter.',
            'final_dosen.boolean' => 'Final Dosen harus berupa boolean.',
            'ada_response.boolean' => 'Ada Response harus berupa boolean.',
            'tampilkan_jadwal.boolean' => 'Tampilkan Jadwal harus berupa boolean.',
            'final.boolean' => 'Final harus berupa boolean.',
            'remedial_her.boolean' => 'Remedial HER harus berupa boolean.',
            'nonaktif_jadwal.boolean' => 'Nonaktif Jadwal harus berupa boolean.',
        ];
    }
}

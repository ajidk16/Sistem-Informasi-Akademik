<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class MataKuliahRequest extends FormRequest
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
    public function rules()
    {
        $id = $this->id; // sesuaikan route param jika berbeda

        return [
            'master_mk_id' => [
                'required',
                'exists:m_master_mk,id',
            ],
            'singkatan' => ['required', 'string', 'max:10'],
            'kurikulum_id' => ['required'],
            'jenis_mk_id' => ['required'],
            'jenis_kurikulum_id' => ['required'],
            'jenis_pilihan_id' => ['required'],
            'konsentrasi_id' => ['required'],
            'sks_tatap_muka' => ['required', 'integer', 'min:0'],
            'sks_praktikum' => ['required', 'integer', 'min:0'],
            'sks_praktek_lapangan' => ['required', 'integer', 'min:0'],
            'sks_simulasi' => ['required', 'integer', 'min:0'],
            'sks_total' => ['required', 'integer', 'min:0'],
            'sesi' => ['required', 'integer', 'min:1'],
            'jumlah_tatap_muka' => ['required', 'integer', 'min:0'],
            'sks_tempuh' => ['required', 'integer', 'min:0'],
            'sks_minimal' => ['required', 'integer', 'min:0'],
            'ipk_minimal' => ['required', 'numeric', 'min:0'],
            'punya_responsi' => ['required', 'boolean'],
            'wajib' => ['required', 'boolean'],
            'praktek_kerja' => ['required', 'boolean'],
            'pengenalan_lapangan' => ['required', 'boolean'],
            'komprehensif' => ['required', 'boolean'],
            'kompetensi' => ['required', 'boolean'],
            'non_sks' => ['required', 'boolean'],
            'tugas_akhir' => ['required', 'boolean'],
            'penanggung_jawab_id' => ['required'],
            'keterangan' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages()
    {
        return [
            // Kode Matakuliah
            'master_mk_id.required' => 'Kode matakuliah wajib diisi.',

            // Singkatan
            'singkatan.required' => 'Singkatan wajib diisi.',
            'singkatan.string' => 'Singkatan harus berupa teks.',
            'singkatan.max' => 'Singkatan maksimal 10 karakter.',

            // Kurikulum
            'kurikulum_id.required' => 'Kurikulum wajib dipilih.',

            // Jenis MK
            'jenis_mk_id.required' => 'Jenis mata kuliah wajib dipilih.',
            'konsentrasi_id.required' => 'Konsentrasi wajib dipilih.',

            // Jenis Kurikulum
            'jenis_kurikulum_id.required' => 'Jenis kurikulum wajib dipilih.',

            // SKS Tatap Muka
            'sks_tatap_muka.required' => 'SKS tatap muka wajib diisi.',
            'sks_tatap_muka.integer' => 'SKS tatap muka harus berupa angka.',
            'sks_tatap_muka.min' => 'SKS tatap muka minimal 0.',

            // SKS Praktikum
            'sks_praktikum.required' => 'SKS praktikum wajib diisi.',
            'sks_praktikum.integer' => 'SKS praktikum harus berupa angka.',
            'sks_praktikum.min' => 'SKS praktikum minimal 0.',

            // SKS Praktek Lapangan
            'sks_praktek_lapangan.required' => 'SKS praktek lapangan wajib diisi.',
            'sks_praktek_lapangan.integer' => 'SKS praktek lapangan harus berupa angka.',
            'sks_praktek_lapangan.min' => 'SKS praktek lapangan minimal 0.',

            // SKS Simulasi
            'sks_simulasi.required' => 'SKS simulasi wajib diisi.',
            'sks_simulasi.integer' => 'SKS simulasi harus berupa angka.',
            'sks_simulasi.min' => 'SKS simulasi minimal 0.',

            // SKS Total
            'sks_total.required' => 'SKS total wajib diisi.',
            'sks_total.integer' => 'SKS total harus berupa angka.',
            'sks_total.min' => 'SKS total minimal 0.',

            // Sesi
            'sesi.required' => 'Sesi wajib diisi.',
            'sesi.integer' => 'Sesi harus berupa angka.',
            'sesi.min' => 'Sesi minimal 1.',

            // Jumlah Tatap Muka
            'jumlah_tatap_muka.required' => 'Jumlah tatap muka wajib diisi.',
            'jumlah_tatap_muka.integer' => 'Jumlah tatap muka harus berupa angka.',
            'jumlah_tatap_muka.min' => 'Jumlah tatap muka minimal 0.',

            // SKS Tempuh
            'sks_tempuh.required' => 'SKS tempuh wajib diisi.',
            'sks_tempuh.integer' => 'SKS tempuh harus berupa angka.',
            'sks_tempuh.min' => 'SKS tempuh minimal 0.',

            // SKS Minimal
            'sks_minimal.required' => 'SKS minimal wajib diisi.',
            'sks_minimal.integer' => 'SKS minimal harus berupa angka.',
            'sks_minimal.min' => 'SKS minimal minimal 0.',

            // IPK Minimal
            'ipk_minimal.required' => 'IPK minimal wajib diisi.',
            'ipk_minimal.numeric' => 'IPK minimal harus berupa angka.',
            'ipk_minimal.min' => 'IPK minimal minimal 0.',

            // Checkbox Boolean
            'punya_responsi.required' => 'Status responsi/lab wajib dipilih.',
            'punya_responsi.boolean' => 'Status responsi/lab harus berupa true atau false.',
            'wajib.required' => 'Status wajib wajib dipilih.',
            'wajib.boolean' => 'Status wajib harus berupa true atau false.',
            'praktek_kerja.required' => 'Status praktek kerja wajib dipilih.',
            'praktek_kerja.boolean' => 'Status praktek kerja harus berupa true atau false.',
            'pengenalan_lapangan.required' => 'Status pengenalan lapangan wajib dipilih.',
            'pengenalan_lapangan.boolean' => 'Status pengenalan lapangan harus berupa true atau false.',
            'komprehensif.required' => 'Status komprehensif wajib dipilih.',
            'komprehensif.boolean' => 'Status komprehensif harus berupa true atau false.',
            'kompetensi.required' => 'Status kompetensi wajib dipilih.',
            'kompetensi.boolean' => 'Status kompetensi harus berupa true atau false.',
            'non_sks.required' => 'Status non SKS wajib dipilih.',
            'non_sks.boolean' => 'Status non SKS harus berupa true atau false.',
            'tugas_akhir.required' => 'Status tugas akhir wajib dipilih.',
            'tugas_akhir.boolean' => 'Status tugas akhir harus berupa true atau false.',

            // Penanggung Jawab
            'penanggung_jawab_id.required' => 'Penanggung jawab wajib dipilih.',

            // Keterangan
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'keterangan.max' => 'Keterangan maksimal 255 karakter.',
        ];
    }
}

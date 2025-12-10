<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class ProdiRequest extends FormRequest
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
        $method = $this->getMethod();

        if ($method === 'POST') {
            return [
                'kode_prodi' => 'required|string|max:10|unique:m_prodi,kode_prodi',
                'nama_prodi' => 'required|string|max:255',
                'fakultas_id' => 'required|exists:m_fakultas,id',
                'nama_inggris' => 'nullable|string|max:255',
                'jenjang' => 'required',
                'gelar' => 'nullable|string|max:20',
                'format_nim' => 'nullable|string|max:50',
                'format_ijazah' => 'nullable|string|max:50',
                'file_ijazah' => 'nullable|string|max:100',
                'format_sk' => 'nullable|string|max:50',
                'format_no_surat_jurusan' => 'nullable|string|max:50',
                'gunakan_nim_sementara' => 'boolean',
                'dapat_pindah_ke_prodi' => 'nullable|array',
                'nama_sesi' => 'nullable|string|max:50',
                'cek_prasyarat' => 'boolean',
                'total_sks_lulus' => 'nullable|integer|min:0',
                'default_sks' => 'nullable|integer|min:0',
                'default_jumlah_kehadiran' => 'nullable|integer|min:1',
                'kode_prodi_dikti' => 'nullable|string|max:20',
                'pajak_honor_dosen' => 'nullable|integer|min:0|max:100',
                'tidak_aktif' => 'boolean',
                'nama_pejabat' => 'nullable|string|max:255',
                'nama_jabatan' => 'nullable|string|max:255',
                'normal_studi' => 'nullable|integer|min:1',
                'batas_studi' => 'nullable|integer|min:1',
                'jml_sesi_tahun' => 'nullable|integer|min:1',
                'no_sk_dikti' => 'nullable|string|max:255',
                'tanggal_sk_dikti' => 'nullable|date',
                'no_sk_ban' => 'nullable|string|max:255',
                'tanggal_sk_ban' => 'nullable|date',
                'akreditasi' => 'nullable|string|max:10',
                'status' => 'required|in:aktif,nonaktif',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('prodi') ? $this->route('prodi')->id : $this->id ?? null;

            return [
                'kode_prodi' => 'required|string|max:10|unique:m_prodi,kode_prodi,'.$id,
                'nama_prodi' => 'required|string|max:255',
                'fakultas_id' => 'required|exists:m_fakultas,id',
                'nama_inggris' => 'nullable|string|max:255',
                'jenjang' => 'required|in:D1,D2,D3,D4,S1,S2,S3',
                'gelar' => 'nullable|string|max:20',
                'format_nim' => 'nullable|string|max:50',
                'format_ijazah' => 'nullable|string|max:50',
                'file_ijazah' => 'nullable|string|max:100',
                'format_sk' => 'nullable|string|max:50',
                'format_no_surat_jurusan' => 'nullable|string|max:50',
                'gunakan_nim_sementara' => 'boolean',
                'dapat_pindah_ke_prodi' => 'nullable|array',
                'nama_sesi' => 'nullable|string|max:50',
                'cek_prasyarat' => 'boolean',
                'total_sks_lulus' => 'nullable|integer|min:0',
                'default_sks' => 'nullable|integer|min:0',
                'default_jumlah_kehadiran' => 'nullable|integer|min:1',
                'kode_prodi_dikti' => 'nullable|string|max:20',
                'pajak_honor_dosen' => 'nullable|integer|min:0|max:100',
                'tidak_aktif' => 'boolean',
                'nama_pejabat' => 'nullable|string|max:255',
                'nama_jabatan' => 'nullable|string|max:255',
                'normal_studi' => 'nullable|integer|min:1',
                'batas_studi' => 'nullable|integer|min:1',
                'jml_sesi_tahun' => 'nullable|integer|min:1',
                'no_sk_dikti' => 'nullable|string|max:255',
                'tanggal_sk_dikti' => 'nullable|date',
                'no_sk_ban' => 'nullable|string|max:255',
                'tanggal_sk_ban' => 'nullable|date',
                'akreditasi' => 'nullable|string|max:10',
                'status' => 'required|in:aktif,nonaktif',
            ];
        }

        return [];
    }

    public function messages(): array
    {
        return [
            'kode_prodi.required' => 'Kode program studi wajib diisi.',
            'kode_prodi.unique' => 'Kode program studi sudah digunakan.',
            'kode_prodi.max' => 'Kode program studi maksimal 10 karakter.',
            'nama_prodi.required' => 'Nama program studi wajib diisi.',
            'nama_prodi.max' => 'Nama program studi maksimal 255 karakter.',
            'fakultas_id.required' => 'Fakultas wajib dipilih.',
            'fakultas_id.exists' => 'Fakultas yang dipilih tidak valid.',
            'jenjang.required' => 'Jenjang wajib dipilih.',
            'jenjang.in' => 'Jenjang yang dipilih tidak valid.',
            'format_nim.max' => 'Format NIM maksimal 50 karakter.',
            'batas_studi.integer' => 'Batas studi harus berupa angka.',
            'batas_studi.min' => 'Batas studi minimal 1 semester.',
            'batas_studi.max' => 'Batas studi maksimal 20 semester.',
            'status.required' => 'Status wajib diisi.',
            'status.in' => 'Status harus aktif atau nonaktif.',
        ];
    }
}

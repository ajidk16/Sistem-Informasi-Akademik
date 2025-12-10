<?php

namespace App\Http\Requests\MasterData\Matakuliah;

use Illuminate\Foundation\Http\FormRequest;

class KurikulumRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'kode' => 'required|string|max:20|unique:m_kurikulum,kode,'.$this->id,
            'sk' => 'required|string|max:50',
            'nama' => 'required|string|max:100',
            'tahun_akademik_id' => 'required|integer|exists:m_tahun_akademik,id',
            'nama_sesi' => 'required|string|max:50',
            'jml_sesi' => 'required|integer|min:1',
            'sks_wajib' => 'required|integer|min:0',
            'sks_pilihan' => 'required|integer|min:0',
            'total_sks' => 'required|integer|min:0',
            'status' => 'required|boolean',
            'finalisasi_oleh_dosen' => 'required|boolean',
        ];
    }

    public function attributes()
    {
        return [
            'kode' => 'Kode Kurikulum',
            'sk' => 'SK Kurikulum',
            'nama' => 'Nama Kurikulum',
            'tahun_akademik_id' => 'Tahun Akademik',
            'nama_sesi' => 'Nama Sesi',
            'jml_sesi' => 'Jumlah Sesi',
            'sks_wajib' => 'SKS Wajib',
            'sks_pilihan' => 'SKS Pilihan',
            'total_sks' => 'Total SKS',
            'status' => 'Status',
            'finalisasi_oleh_dosen' => 'Finalisasi Dosen',
        ];
    }
}

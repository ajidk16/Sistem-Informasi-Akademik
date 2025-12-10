<?php

namespace App\Http\Requests\MasterData\Mahasiswa;

use Illuminate\Foundation\Http\FormRequest;

class OrangTuaRequest extends FormRequest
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
        return [
            'ayah_nik' => 'required|string|max:16',
            'ayah_nama' => 'required|string|max:100',
            'ayah_tempat_lahir' => 'required|string|max:100',
            'ayah_tanggal_lahir' => 'required|date',
            'ayah_agama_id' => 'required',
            'ayah_pendidikan_id' => 'required',
            'ayah_pekerjaan_id' => 'required',
            'ayah_penghasilan_id' => 'required',
            'ayah_status_hidup' => 'nullable|boolean',
            'ibu_nik' => 'required|string|max:16',
            'ibu_nama' => 'required|string|max:100',
            'ibu_tempat_lahir' => 'required|string|max:100',
            'ibu_tanggal_lahir' => 'required|date',
            'ibu_agama_id' => 'required',
            'ibu_pendidikan_id' => 'required',
            'ibu_pekerjaan_id' => 'required',
            'ibu_penghasilan_id' => 'required',
            'ibu_status_hidup' => 'nullable|boolean',
            'alamat' => 'required|string|max:255',
            'rt' => 'required|string|max:10',
            'rw' => 'required|string|max:10',
            'kode_pos' => 'required|string|max:10',
            'provinsi' => 'required|string|max:100',
            'negara' => 'required|string|max:100',
            'provinsi' => 'required|string|max:100',
            'kota' => 'required|string|max:100',
            'kecamatan' => 'required|string|max:100',
            'kelurahan' => 'required|string|max:100',
            'telepon' => 'nullable|string|max:15',
            'handphone' => 'nullable|string|max:15',
            'email' => 'nullable|email|max:100',
        ];
    }

    public function messages()
    {
        return [
            'ayah_nik.required' => 'NIK Ayah harus diisi.',
            'ayah_nama.required' => 'Nama Ayah harus diisi.',
            'ayah_tempat_lahir.required' => 'Tempat Lahir Ayah harus diisi.',
            'ayah_tanggal_lahir.required' => 'Tanggal Lahir Ayah harus diisi.',
            'ayah_agama_id.required' => 'Agama Ayah harus dipilih.',
            'ayah_pendidikan_id.required' => 'Pendidikan Ayah harus dipilih.',
            'ayah_pekerjaan_id.required' => 'Pekerjaan Ayah harus dipilih.',
            'ayah_penghasilan_id.required' => 'Penghasilan Ayah harus dipilih.',
            'ibu_nik.required' => 'NIK Ibu harus diisi.',
            'ibu_nama.required' => 'Nama Ibu harus diisi.',
            'ibu_tempat_lahir.required' => 'Tempat Lahir Ibu harus diisi.',
            'ibu_tanggal_lahir.required' => 'Tanggal Lahir Ibu harus diisi.',
            'ibu_agama_id.required' => 'Agama Ibu harus dipilih.',
            'ibu_pendidikan_id.required' => 'Pendidikan Ibu harus dipilih.',
            'ibu_pekerjaan_id.required' => 'Pekerjaan Ibu harus dipilih.',
            'ibu_penghasilan_id.required' => 'Penghasilan Ibu harus dipilih.',
            'alamat.required' => 'Alamat harus diisi.',
            'rt.required' => 'RT harus diisi.',
            'rw.required' => 'RW harus diisi.',
            'kode_pos.required' => 'Kode Pos harus diisi.',
            'provinsi.required' => 'Provinsi harus diisi.',
            'negara.required' => 'Negara harus diisi.',
            'kota.required' => 'Kota harus diisi.',
            'kecamatan.required' => 'Kecamatan harus diisi.',
            'kelurahan.required' => 'Kelurahan harus diisi.',
            'telepon.max' => 'Telepon tidak boleh lebih dari 15 karakter.',
            'handphone.max' => 'Handphone tidak boleh lebih dari 15 karakter.',
            'email.email' => 'Email tidak valid.',
            'email.max' => 'Email tidak boleh lebih dari 100 karakter.',
        ];
    }
}

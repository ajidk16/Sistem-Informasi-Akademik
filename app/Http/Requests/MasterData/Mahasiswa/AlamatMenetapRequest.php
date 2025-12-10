<?php

namespace App\Http\Requests\MasterData\Mahasiswa;

use Illuminate\Foundation\Http\FormRequest;

class AlamatMenetapRequest extends FormRequest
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
            'jenis_tempat_tinggal_id' => ['required', 'integer'],
            'alat_transportasi_id' => ['required', 'integer'],
            'alamat' => ['required', 'string', 'max:255'],
            'rt' => ['required', 'string', 'max:10'],
            'rw' => ['required', 'string', 'max:10'],
            'kode_pos' => ['nullable', 'string', 'max:10'],
            'nomor_kendaraan' => ['nullable', 'string', 'max:20'],
            'negara' => ['nullable', 'string', 'max:100'],
            'province_id' => ['nullable', 'integer'],
            'kota' => ['nullable', 'string', 'max:100'],
            'kecamatan' => ['nullable', 'string', 'max:100'],
            'kelurahan' => ['nullable', 'string', 'max:100'],
            'dusun' => ['nullable', 'string', 'max:100'],
            'telepon' => ['nullable', 'string', 'max:20'],
            'nama_kantor' => ['nullable', 'string', 'max:255'],
            'alamat_kantor' => ['nullable', 'string', 'max:255'],
            'rt_kantor' => ['nullable', 'string', 'max:10'],
            'rw_kantor' => ['nullable', 'string', 'max:10'],
            'kota_kantor' => ['nullable', 'string', 'max:100'],
            'kode_pos_kantor' => ['nullable', 'string', 'max:10'],
            'kelurahan_kantor' => ['nullable', 'string', 'max:100'],
            'kecamatan_kantor' => ['nullable', 'string', 'max:100'],
            'provinsi_kantor' => ['nullable', 'string', 'max:100'],
            'negara_kantor' => ['nullable', 'string', 'max:100'],
            'telepon_kantor' => ['nullable', 'string', 'max:20'],
        ];
    }

    public function messages()
    {
        return [
            'jenis_tempat_tinggal_id.required' => 'Jenis tempat tinggal harus diisi.',
            'alat_transportasi_id.required' => 'Alat transportasi harus diisi.',
            'alamat.required' => 'Alamat harus diisi.',
            'rt.required' => 'RT harus diisi.',
            'rw.required' => 'RW harus diisi.',
            'kode_pos.required' => 'Kode pos harus diisi.',
            'negara.required' => 'Negara harus diisi.',
            'province_id.required' => 'Provinsi harus diisi.',
            'kota.required' => 'Kota harus diisi.',
            'kecamatan.required' => 'Kecamatan harus diisi.',
            'kelurahan.required' => 'Kelurahan harus diisi.',
            'dusun.required' => 'Dusun harus diisi.',
            'telepon.required' => 'Telepon harus diisi.',
            'nama_kantor.required' => 'Nama kantor harus diisi.',
            'alamat_kantor.required' => 'Alamat kantor harus diisi.',
            'rt_kantor.required' => 'RT kantor harus diisi.',
            'rw_kantor.required' => 'RW kantor harus diisi.',
            'kota_kantor.required' => 'Kota kantor harus diisi.',
            'kode_pos_kantor.required' => 'Kode pos kantor harus diisi.',
            'provinsi_kantor.required' => 'Provinsi kantor harus diisi.',
            'negara_kantor.required' => 'Negara kantor harus diisi.',
            'telepon_kantor.required' => 'Telepon kantor harus diisi.',
        ];
    }
}

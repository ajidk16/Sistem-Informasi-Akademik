<?php

namespace App\Http\Requests\MasterData\Biaya;

use Illuminate\Foundation\Http\FormRequest;

class BiayaPotonganMahasiswaRequest extends FormRequest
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

        if ($method == 'POST') {
            return [
                'kode_tahun' => 'required|string|max:10',
                'kode_sk' => 'required|string|max:50|unique:m_biaya_potongan_mahasiswa,kode_sk',
                'nama' => 'required|string|max:255',
                'catatan' => 'nullable|string',
                'default' => 'nullable|boolean',
                'bipot' => 'nullable',
                'batas_konfirmasi_bayar' => 'numeric|min:0',
                'batas_bayar_uts' => 'numeric|min:0',
                'batas_bayar_uts_nominal' => 'numeric|min:0',
                'batas_bayar_uas' => 'numeric|min:0',
                'batas_bayar_uas_nominal' => 'numeric|min:0',
                'status' => 'required',
                'prodi_id' => 'required|exists:m_prodi,id',
                'program_id' => 'required|exists:m_program,id',
            ];
        } else {
            // untuk PUT/PATCH
            return [
                'kode_tahun' => 'required|string|max:10',
                'kode_sk' => 'required|string|max:50|unique:m_biaya_potongan_mahasiswa,kode_sk,'.$this->id,
                'nama' => 'required|string|max:255',
                'catatan' => 'nullable|string',
                'default' => 'nullable|boolean',
                'bipot' => 'nullable',
                'batas_konfirmasi_bayar' => 'numeric|min:0',
                'batas_bayar_uts' => 'numeric|min:0',
                'batas_bayar_uts_nominal' => 'numeric|min:0',
                'batas_bayar_uas' => 'numeric|min:0',
                'batas_bayar_uas_nominal' => 'numeric|min:0',
                'status' => 'required',
                'prodi_id' => 'required|exists:m_prodi,id',
                'program_id' => 'required|exists:m_program,id',
            ];
        }
    }

    /**
     * Get custom attributes for validator errors.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'kode_tahun' => 'kode tahun',
            'kode_sk' => 'kode SK',
            'nama' => 'nama biaya potongan',
            'catatan' => 'catatan',
            'default' => 'default',
            'bipot' => 'biaya potongan',
            'batas_konfirmasi_bayar' => 'batas konfirmasi bayar',
            'batas_bayar_uts' => 'batas bayar UTS',
            'batas_bayar_uts_nominal' => 'nominal batas bayar UTS',
            'batas_bayar_uas' => 'batas bayar UAS',
            'batas_bayar_uas_nominal' => 'nominal batas bayar UAS',
            'status' => 'status',
            'prodi_id' => 'program studi',
            'program_id' => 'program',
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'kode_tahun.required' => 'Kode tahun wajib diisi.',
            'kode_tahun.string' => 'Kode tahun harus berupa teks.',
            'kode_tahun.max' => 'Kode tahun maksimal 10 karakter.',
            'kode_sk.required' => 'Kode SK wajib diisi.',
            'kode_sk.string' => 'Kode SK harus berupa teks.',
            'kode_sk.max' => 'Kode SK maksimal 50 karakter.',
            'kode_sk.unique' => 'Kode SK sudah digunakan.',
            'nama.required' => 'Nama biaya potongan wajib diisi.',
            'nama.string' => 'Nama biaya potongan harus berupa teks.',
            'nama.max' => 'Nama biaya potongan maksimal 255 karakter.',
            'catatan.string' => 'Catatan harus berupa teks.',
            'default.boolean' => 'Default harus berupa nilai benar atau salah.',
            'bipot.numeric' => 'Biaya potongan harus berupa angka.',
            'bipot.min' => 'Biaya potongan minimal 0.',
            'batas_konfirmasi_bayar.date' => 'Batas konfirmasi bayar harus berupa tanggal yang valid.',
            'batas_bayar_uts.date' => 'Batas bayar UTS harus berupa tanggal yang valid.',
            'batas_bayar_uts_nominal.numeric' => 'Nominal batas bayar UTS harus berupa angka.',
            'batas_bayar_uts_nominal.min' => 'Nominal batas bayar UTS minimal 0.',
            'batas_bayar_uas.date' => 'Batas bayar UAS harus berupa tanggal yang valid.',
            'batas_bayar_uas_nominal.numeric' => 'Nominal batas bayar UAS harus berupa angka.',
            'batas_bayar_uas_nominal.min' => 'Nominal batas bayar UAS minimal 0.',
            'status.required' => 'Status wajib diisi.',
            'status.in' => 'Status harus aktif atau tidak_aktif.',
            'prodi_id.required' => 'Program studi wajib dipilih.',
            'prodi_id.exists' => 'Program studi yang dipilih tidak valid.',
            'program_id.required' => 'Program wajib dipilih.',
            'program_id.exists' => 'Program yang dipilih tidak valid.',
        ];
    }
}

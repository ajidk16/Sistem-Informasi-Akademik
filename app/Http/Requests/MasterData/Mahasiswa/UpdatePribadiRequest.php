<?php

namespace App\Http\Requests\MasterData\Mahasiswa;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePribadiRequest extends FormRequest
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
            'nokk' => 'required|string|max:36',
            'sim' => 'nullable|string|max:16',
            'nik' => 'required|string|max:36',
            'npwp' => 'nullable|string|max:20',
            'jenis_kelamin' => 'required|string',
            'kps' => 'nullable|string|max:36',
            'vaksinasi' => 'nullable|string|max:36',
            'status_pernikahan' => 'nullable|string|max:36',
            'nama' => 'required|string|max:255',
            'nama_panggilan' => 'nullable|string|max:255',
            'tempat_lahir' => 'required|string|max:255',
            'agama_id' => 'required',
            'tempat_lahir' => 'required|string|max:255',
            'tanggal_lahir' => 'required|date',
            'negara_id' => 'required',
            'provinsi' => 'required',
            'kota' => 'required',
            'kecamatan' => 'required',
            'kelurahan' => 'required',
            'dusun' => 'required',
            'rt' => 'required|string|max:3',
            'rw' => 'required|string|max:3',
            'kode_pos' => 'required|string|max:5',
            'alamat' => 'required|string|max:255',
            'whatsapp' => 'required|string|max:15',
            'email' => 'required|string|email|max:255',
            'suku' => 'nullable|string|max:50',
            'ukuran_baju' => 'nullable|string|max:50',
            'ukuran_almamater' => 'nullable|string|max:50',
            'berat_badan' => 'nullable|numeric|max:1000',
            'tinggi_badan' => 'nullable|numeric|max:1000'
        ];
    }

    public function messages()
    {
        return [
            'nokk.required' => 'Nomor Kartu Keluarga wajib diisi',
            'nokk.string' => 'Nomor Kartu Keluarga harus berupa string',
            'nokk.max' => 'Nomor Kartu Keluarga maksimal 36 karakter',
            'sim.string' => 'Nomor SIM harus berupa string',
            'sim.max' => 'Nomor SIM maksimal 16 karakter',
            'nik.required' => 'Nomor Induk Kependudukan wajib diisi',
            'nik.string' => 'Nomor Induk Kependudukan harus berupa string',
            'nik.max' => 'Nomor Induk Kependudukan maksimal 36 karakter',
            'npwp.string' => 'Nomor NPWP harus berupa string',
            'npwp.max' => 'Nomor NPWP maksimal 20 karakter',
            'jenis_kelamin.required' => 'Jenis Kelamin wajib diisi',
            'jenis_kelamin.string' => 'Jenis Kelamin harus berupa string',
            'kps.string' => 'Nomor KPS harus berupa string',
            'kps.max' => 'Nomor KPS maksimal 36 karakter',
            'vaksinasi.string' => 'Status Vaksinasi harus berupa string',
            'vaksinasi.max' => 'Status Vaksinasi maksimal 36 karakter',
            'status_pernikahan.string' => 'Status Pernikahan harus berupa string',
            'status_pernikahan.max' => 'Status Pernikahan maksimal 36 karakter',
            'nama.required' => 'Nama Lengkap wajib diisi',
            'nama.string' => 'Nama Lengkap harus berupa string',
            'nama.max' => 'Nama Lengkap maksimal 255 karakter',
            'nama_panggilan.string' => 'Nama Panggilan harus berupa string',
            'nama_panggilan.max' => 'Nama Panggilan maksimal 255 karakter',
            'tempat_lahir.required' => 'Tempat Lahir wajib diisi',
            'tempat_lahir.string' => 'Tempat Lahir harus berupa string',
            'tempat_lahir.max' => 'Tempat Lahir maksimal 255 karakter',
            'agama_id.required' => 'Agama wajib dipilih',
            'tanggal_lahir.required' => 'Tanggal Lahir wajib diisi',
            'tanggal_lahir.date' => 'Tanggal Lahir harus berupa tanggal yang valid',
        ];
    }
}

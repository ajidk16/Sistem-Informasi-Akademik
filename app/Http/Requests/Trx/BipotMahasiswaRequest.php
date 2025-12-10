<?php

namespace App\Http\Requests\Trx;

use Illuminate\Foundation\Http\FormRequest;

class BipotMahasiswaRequest extends FormRequest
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
                'kampus_id' => 'required|integer',
                'print' => 'nullable|integer',
                'pmb_id' => 'nullable|string|max:36',
                'mahasiswa_id' => 'nullable|string|max:36',
                'tahun_id' => 'nullable|string|max:10',
                'bipot_detail_id' => 'nullable|integer',
                'bipot_id' => 'nullable|integer',
                'tambahan_nama' => 'nullable|string|max:255',
                'urut' => 'nullable|integer',
                'trx_kode' => 'nullable|string|max:36',
                'jumlah' => 'required|integer',
                'nominal' => 'required|integer',
                'bayar' => 'required|integer',
                'dispensasi' => 'nullable|boolean',
                'nomor_dispensasi' => 'nullable|string|max:36',
                'catatan' => 'nullable|string|max:255',
                'draf' => 'nullable|boolean',
            ];
        } else {
            $rules = [
                'kampus_id' => 'sometimes|required|integer',
                'print' => 'sometimes|nullable|integer',
                'pmb_id' => 'sometimes|nullable|string|max:36',
                'mahasiswa_id' => 'sometimes|nullable|string|max:36',
                'tahun_id' => 'sometimes|nullable|string|max:10',
                'bipot_detail_id' => 'sometimes|nullable|integer',
                'bipot_id' => 'sometimes|nullable|integer',
                'tambahan_nama' => 'sometimes|nullable|string|max:255',
                'urut' => 'sometimes|required|integer',
                'trx_kode' => 'sometimes|required|string|max:36',
                'jumlah' => 'sometimes|required|integer',
                'nominal' => 'sometimes|required|integer',
                'bayar' => 'sometimes|required|integer',
                'dispensasi' => 'sometimes|nullable|boolean',
                'nomor_dispensasi' => 'sometimes|nullable|string|max:36',
                'catatan' => 'sometimes|nullable|string|max:255',
                'draf' => 'sometimes|nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'bipot_id.required' => 'Bipot ID wajib diisi.',
            'kampus_id.required' => 'Kampus ID wajib diisi.',
            'print.integer' => 'Print harus berupa angka.',
            'pmb_id.string' => 'PMB ID harus berupa teks.',
            'mahasiswa_id.string' => 'Mahasiswa ID harus berupa teks.',
            'tahun_id.string' => 'Tahun ID harus berupa teks.',
            'bipot_detail_id.integer' => 'Bipot Detail ID harus berupa angka.',
            'bipot_id.integer' => 'Bipot ID harus berupa angka.',
            'tambahan_nama.string' => 'Tambahan Nama harus berupa teks.',
            'urut.required' => 'Urut wajib diisi.',
            'urut.integer' => 'Urut harus berupa angka.',
            'trx_kode.required' => 'Kode Transaksi wajib diisi.',
            'jumlah.required' => 'Jumlah wajib diisi.',
            'jumlah.integer' => 'Jumlah harus berupa angka.',
            'nominal.required' => 'Nominal wajib diisi.',
            'nominal.integer' => 'Nominal harus berupa angka.',
            'bayar.required' => 'Bayar wajib diisi.',
            'bayar.integer' => 'Bayar harus berupa angka.',
            'dispensasi.boolean' => 'Dispensasi harus berupa true atau false.',
            'nomor_dispensasi.string' => 'Nomor Dispensasi harus berupa teks.',
            'catatan.string' => 'Catatan harus berupa teks.',
            'draf.boolean' => 'Draf harus berupa true atau false.',
        ];
    }
}

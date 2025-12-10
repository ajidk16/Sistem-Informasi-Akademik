<?php

namespace App\Http\Requests\KaPmb\Setup;

use Illuminate\Foundation\Http\FormRequest;

class SetupGelombangPmbRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'kode' => 'required|string|max:50',
            'nama' => 'required|string|max:255',
            'urutan' => 'required|integer|min:1',
            'format_no_sk' => 'required|string|max:255',
            'format_no_aplikan' => 'required|string|max:255',
            'digit_no_aplikan' => 'required|integer|min:1|max:10',
            'format_no_pendaftaran' => 'required|string|max:255',
            'digit_no_pendaftaran' => 'required|integer|min:1|max:10',
            'materi_sk' => 'required|string',
            'tgl_pra_pkk' => 'required|date',
            'tgl_krs' => 'required|date',
            'tgl_bimbingan_akademik' => 'required|date',
            'tgl_perkuliahan' => 'required|date',
            'tahun' => 'required|integer|min:2000|max:2099',
            'status' => 'sometimes|boolean',
            'created_by' => 'nullable|integer',
            'updated_by' => 'nullable|integer',
            'created_at' => 'nullable|date',
            'updated_at' => 'nullable|date',
            'deleted_at' => 'nullable|date',
            'tgl_pmb.from' => 'date',
            'tgl_pmb.to' => 'date',
            'tgl_usm.from' => 'date',
            'tgl_usm.to' => 'date',
            'tgl_registrasi.from' => 'date',
            'tgl_registrasi.to' => 'date',
            'tgl_pembayaran.from' => 'date',
            'tgl_pembayaran.to' => 'date',
            'query_script' => 'nullable|string',
        ];

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kode.required' => 'Kode gelombang wajib diisi.',
            'kode.string' => 'Kode gelombang harus berupa teks.',
            'kode.max' => 'Kode gelombang maksimal 50 karakter.',
            'nama.required' => 'Nama gelombang wajib diisi.',
            'nama.string' => 'Nama gelombang harus berupa teks.',
            'nama.max' => 'Nama gelombang maksimal 255 karakter.',
            'urutan.required' => 'Urutan wajib diisi.',
            'urutan.integer' => 'Urutan harus berupa angka.',
            'urutan.min' => 'Urutan minimal bernilai 1.',
            'format_no_sk.required' => 'Format nomor SK wajib diisi.',
            'format_no_sk.string' => 'Format nomor SK harus berupa teks.',
            'format_no_sk.max' => 'Format nomor SK maksimal 255 karakter.',
            'format_no_aplikan.required' => 'Format nomor aplikasian wajib diisi.',
            'format_no_aplikan.string' => 'Format nomor aplikasian harus berupa teks.',
            'format_no_aplikan.max' => 'Format nomor aplikasian maksimal 255 karakter.',
            'digit_no_aplikan.required' => 'Digit nomor aplikasian wajib diisi.',
            'digit_no_aplikan.integer' => 'Digit nomor aplikasian harus berupa angka.',
            'digit_no_aplikan.min' => 'Digit nomor aplikasian minimal 1.',
            'digit_no_aplikan.max' => 'Digit nomor aplikasian maksimal 10.',
            'format_no_pendaftaran.required' => 'Format nomor pendaftaran wajib diisi.',
            'format_no_pendaftaran.string' => 'Format nomor pendaftaran harus berupa teks.',
            'format_no_pendaftaran.max' => 'Format nomor pendaftaran maksimal 255 karakter.',
            'digit_no_pendaftaran.required' => 'Digit nomor pendaftaran wajib diisi.',
            'digit_no_pendaftaran.integer' => 'Digit nomor pendaftaran harus berupa angka.',
            'digit_no_pendaftaran.min' => 'Digit nomor pendaftaran minimal 1.',
            'digit_no_pendaftaran.max' => 'Digit nomor pendaftaran maksimal 10.',
            'materi_sk.required' => 'Materi SK wajib diisi.',
            'materi_sk.string' => 'Materi SK harus berupa teks.',
            'tgl_pra_pkk.required' => 'Tanggal pra PKK wajib diisi.',
            'tgl_pra_pkk.date' => 'Tanggal pra PKK harus berupa tanggal yang valid.',
            'tgl_krs.required' => 'Tanggal KRS wajib diisi.',
            'tgl_krs.date' => 'Tanggal KRS harus berupa tanggal yang valid.',
            'tgl_bimbingan_akademik.required' => 'Tanggal bimbingan akademik wajib diisi.',
            'tgl_bimbingan_akademik.date' => 'Tanggal bimbingan akademik harus berupa tanggal yang valid.',
            'tgl_perkuliahan.required' => 'Tanggal perkuliahan wajib diisi.',
            'tgl_perkuliahan.date' => 'Tanggal perkuliahan harus berupa tanggal yang valid.',
            'tahun.required' => 'Tahun wajib diisi.',
            'tahun.integer' => 'Tahun harus berupa angka.',
            'tahun.min' => 'Tahun minimal 2000.',
            'tahun.max' => 'Tahun maksimal 2099.',
            'status.boolean' => 'Status harus berupa true atau false.',
            'created_by.integer' => 'Created by harus berupa angka.',
            'updated_by.integer' => 'Updated by harus berupa angka.',
            'created_at.date' => 'Created at harus berupa tanggal yang valid.',
            'updated_at.date' => 'Updated at harus berupa tanggal yang valid.',
            'deleted_at.date' => 'Deleted at harus berupa tanggal yang valid.',
            'tgl_pmb.from.date' => 'Tanggal PMB dari harus berupa tanggal yang valid.',
            'tgl_pmb.to.date' => 'Tanggal PMB sampai harus berupa tanggal yang valid.',
            'tgl_usm.from.date' => 'Tanggal USM dari harus berupa tanggal yang valid.',
            'tgl_usm.to.date' => 'Tanggal USM sampai harus berupa tanggal yang valid.',
            'tgl_registrasi.from.date' => 'Tanggal registrasi dari harus berupa tanggal yang valid.',
            'tgl_registrasi.to.date' => 'Tanggal registrasi sampai harus berupa tanggal yang valid.',
            'tgl_pembayaran.from.date' => 'Tanggal pembayaran dari harus berupa tanggal yang valid.',
            'tgl_pembayaran.to.date' => 'Tanggal pembayaran sampai harus berupa tanggal yang valid.',
            'query_script.string' => 'Query script harus berupa teks.',
        ];
    }
}

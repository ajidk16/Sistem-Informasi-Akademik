<?php

namespace App\Http\Requests\KaBAA;

use Illuminate\Foundation\Http\FormRequest;

class TahunAkademikRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'prodi_id' => 'required|exists:m_prodi,id',
            'program_id' => 'required|exists:m_program,id',
            'tahun' => 'required|string|max:10',
            'nama_tahun_akademik' => 'required|string|max:255',
            'waktu_krs.from' => 'required|date',
            'waktu_krs.to' => 'required|date|after_or_equal:waktu_krs.from',
            'krs_online.from' => 'required|date',
            'krs_online.to' => 'required|date|after_or_equal:krs_online.from',
            'waktu_ubah_krs.from' => 'required|date',
            'waktu_ubah_krs.to' => 'required|date|after_or_equal:waktu_ubah_krs.from',
            'waktu_kuliah.from' => 'required|date',
            'waktu_kuliah.to' => 'required|date|after_or_equal:waktu_kuliah.from',
            'waktu_bayar.from' => 'required|date',
            'waktu_bayar.to' => 'required|date|after_or_equal:waktu_bayar.from',
            'waktu_uts.from' => 'required|date',
            'waktu_uts.to' => 'required|date|after_or_equal:waktu_uts.from',
            'waktu_uas.from' => 'required|date',
            'waktu_uas.to' => 'required|date|after_or_equal:waktu_uas.from',
            'set_cuti' => 'required|date',
            'tanggal_nilai' => 'required|date',
            'catatan' => 'nullable|string',
            'termasuk_semester_pendek' => 'boolean',
            'ada_bipot' => 'boolean',
            'ada_calon_mahasiswa' => 'boolean',
            'status' => 'boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'prodi_id.required' => 'Program Studi wajib diisi.',
            'program_id.required' => 'Program Pendidikan wajib diisi.',
            'tahun.required' => 'Tahun Akademik wajib diisi.',
            'nama_tahun_akademik.required' => 'Nama Tahun Akademik wajib diisi.',
            'waktu_krs.from.required' => 'Tanggal mulai KRS wajib diisi.',
            'waktu_krs.to.required' => 'Tanggal selesai KRS wajib diisi.',
            'krs_online.from.required' => 'Tanggal mulai KRS Online wajib diisi.',
            'krs_online.to.required' => 'Tanggal selesai KRS Online wajib diisi.',
            'waktu_ubah_krs.from.required' => 'Tanggal mulai Ubah KRS wajib diisi.',
            'waktu_ubah_krs.to.required' => 'Tanggal selesai Ubah KRS wajib diisi.',
            'waktu_kuliah.from.required' => 'Tanggal mulai Kuliah wajib diisi.',
            'waktu_kuliah.to.required' => 'Tanggal selesai Kuliah wajib diisi.',
            'waktu_bayar.from.required' => 'Tanggal mulai Bayar wajib diisi.',
            'waktu_bayar.to.required' => 'Tanggal selesai Bayar wajib diisi.',
            'waktu_uts.from.required' => 'Tanggal mulai UTS wajib diisi.',
            'waktu_uts.to.required' => 'Tanggal selesai UTS wajib diisi.',
            'waktu_uas.from.required' => 'Tanggal mulai UAS wajib diisi.',
            'waktu_uas.to.required' => 'Tanggal selesai UAS wajib diisi.',
            'set_cuti.required' => 'Tanggal Cuti wajib diisi.',
            'tanggal_nilai.required' => 'Tanggal Nilai wajib diisi.',
        ];
    }
}

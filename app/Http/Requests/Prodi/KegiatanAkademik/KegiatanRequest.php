<?php

namespace App\Http\Requests\Prodi\KegiatanAkademik;

use Illuminate\Foundation\Http\FormRequest;

class KegiatanRequest extends FormRequest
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
                'qrcode' => 'nullable|string|max:255',
                'token' => 'nullable|string|max:255',
                'tanggal' => 'required|date',
                'kode_kegiatan' => 'required|string|max:255',
                'nama' => 'required|string|max:255',
                'materi' => 'required|string|max:255',
                'keterangan' => 'required|string|max:255',
                'tahun_akademik_id' => 'required|exists:m_tahun_akademik,id',
                'jenis_aktivitas_id' => 'required|exists:m_jenis_aktivitas,id',
                'kampus_id' => 'nullable|exists:m_kampus,id',
                'fakultas_id' => 'required|exists:m_fakultas,id',
                'file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,ppt,pptx|max:2048',
                'file_2' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,ppt,pptx|max:2048',
                'materi_sertifikat' => 'nullable|string|max:255',
                'format_nomor' => 'required|string|max:255',
                'pejabat' => 'required|string|max:255',
                'status' => 'nullable|boolean',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules = [
                'qrcode' => 'nullable|string|max:255',
                'token' => 'nullable|string|max:255',
                'tanggal' => 'nullable|date',
                'kode_kegiatan' => 'nullable|string|max:255',
                'nama' => 'nullable|string|max:255',
                'materi' => 'nullable|string|max:255',
                'keterangan' => 'nullable|string|max:255',
                'tahun_akademik_id' => 'nullable|exists:m_tahun_akademik,id',
                'jenis_aktivitas_id' => 'nullable|exists:m_jenis_aktivitas,id',
                'kampus_id' => 'nullable|exists:m_kampus,id',
                'fakultas_id' => 'nullable|exists:m_fakultas,id',
                'file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,ppt,pptx|max:2048',
                'file_2' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,ppt,pptx|max:2048',
                'materi_sertifikat' => 'nullable|string|max:255',
                'format_nomor' => 'nullable|string|max:255',
                'pejabat' => 'nullable|string|max:255',
                'status' => 'nullable|boolean',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'tanggal.required' => 'Tanggal kegiatan harus diisi.',
            'kode_kegiatan.required' => 'Kode kegiatan harus diisi.',
            'nama.required' => 'Nama kegiatan harus diisi.',
            'materi.required' => 'Materi kegiatan harus diisi.',
            'keterangan.required' => 'Keterangan kegiatan harus diisi.',
            'tahun_akademik_id.required' => 'Tahun akademik harus dipilih.',
            'jenis_aktivitas_id.required' => 'Jenis aktivitas harus dipilih.',
            'fakultas_id.required' => 'Fakultas harus dipilih.',
            'file.mimes' => 'File harus berupa dokumen dengan format PDF, DOC, DOCX, XLS, XLSX, PPT, atau PPTX.',
            'file_2.mimes' => 'File 2 harus berupa dokumen dengan format PDF, DOC, DOCX, XLS, XLSX, PPT, atau PPTX.',
            'file.max' => 'Ukuran file tidak boleh lebih dari 2MB.',
            'file_2.max' => 'Ukuran file 2 tidak boleh lebih dari 2MB.',
            'materi_sertifikat.max' => 'Materi sertifikat tidak boleh lebih dari 255 karakter.',
            'format_nomor.required' => 'Format nomor harus diisi.',
            'pejabat.required' => 'Pejabat harus diisi.',
            'status.boolean' => 'Status harus berupa nilai boolean (true/false).',
        ];
    }
}

<?php

namespace App\Http\Requests\Prodi\KegiatanAkademik;

use Illuminate\Foundation\Http\FormRequest;

class PresensiRequest extends FormRequest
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
                'kegiatan_kelompok_id' => 'required',
                'peserta_id' => 'required',
                'nama' => 'required|string|max:255',
                'sebagai' => 'required|string|max:255',
                'hadir' => 'nullable|boolean',
                'nomor_sertifikat' => 'nullable|string|max:255',
                'cetak' => 'nullable|boolean',
                'tanggal_cetak' => 'nullable|date',
                'whatsapp' => 'required|string|max:255',
            ];
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules = [
                'kegiatan_kelompok_id' => 'required',
                'peserta_id' => 'required',
                'nama' => 'required|string|max:255',
                'sebagai' => 'required|string|max:255',
                'hadir' => 'nullable|boolean',
                'nomor_sertifikat' => 'nullable|string|max:255',
                'cetak' => 'nullable|boolean',
                'tanggal_cetak' => 'nullable|date',
                'whatsapp' => 'required|string|max:255',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'kegiatan_kelompok_id.required' => 'Kelompok wajib diisi',
            'nama.required' => 'Nama wajib diisi',
            'sebagai.required' => 'Sebagai wajib diisi',
            'hadir.required' => 'Kehadiran wajib diisi',
            'tanggal_cetak.date' => 'Tanggal cetak harus berupa tanggal yang valid',
            'whatsapp.string' => 'WhatsApp harus berupa teks',
            'whatsapp.max' => 'WhatsApp tidak boleh lebih dari 255 karakter',
        ];
    }
}

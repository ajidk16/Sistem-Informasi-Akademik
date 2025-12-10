<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class UniversitasRequest extends FormRequest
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
            'kode_universitas' => 'required|string|max:10',
            'kode_perguruan_tinggi' => 'required|string|max:10',
            'name' => 'required|string|max:100',
            'yayasan' => 'nullable|string|max:100',
            'tanggal_berdiri' => 'required|date',
            'alamat' => 'nullable|string',
            'kota' => 'nullable|string|max:50',
            'kode_pos' => 'nullable|string|max:10',
            'phone' => 'nullable|string|max:20',
            'fax' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:100',
            'website' => 'nullable|string|max:100',
            'no_akta' => 'nullable|string|max:50',
            'tanggal_akta' => 'nullable|date',
            'no_pengesahan' => 'nullable|string|max:50',
            'tanggal_pengesahan' => 'nullable|date',
            'logo' => 'nullable|file|mimes:jpg,jpeg,png,svg,webp|max:2048',
            'status' => 'required|in:aktif,nonaktif',
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'kode_universitas.required' => 'Kode universitas wajib diisi.',
            'kode_universitas.string' => 'Kode universitas harus berupa teks.',
            'kode_universitas.max' => 'Kode universitas maksimal 20 karakter.',
            'kode_perguruan_tinggi.required' => 'Kode perguruan tinggi wajib di
isi.',
            'kode_perguruan_tinggi.string' => 'Kode perguruan tinggi harus berupa teks.',
            'kode_perguruan_tinggi.max' => 'Kode perguruan tinggi maksimal 20 karakter.',
            'name.required' => 'Nama universitas wajib diisi.',
            'name.string' => 'Nama universitas harus berupa teks.',
            'name.max' => 'Nama universitas maksimal 100 karakter.',
            'yayasan.string' => 'Yayasan harus berupa teks.',
            'yayasan.max' => 'Yayasan maksimal 100 karakter.',
            'tanggal_berdiri.required' => 'Tanggal berdiri wajib diisi.',
            'tanggal_berdiri.date' => 'Tanggal berdiri harus berupa tanggal yang valid
            .',
            'alamat.string' => 'Alamat harus berupa teks.',
            'kota.string' => 'Kota harus berupa teks.',
            'kota.max' => 'Kota maksimal 50 karakter.',
            'kode_pos.string' => 'Kode pos harus berupa teks.',
            'kode_pos.max' => 'Kode pos maksimal 10 karakter.',
            'phone.string' => 'Telepon harus berupa teks.',
            'phone.max' => 'Telepon maksimal 20 karakter.',
            'fax.string' => 'Fax harus berupa teks.',
            'fax.max' => 'Fax maksimal 20 karakter.',
            'email.email' => 'Email harus berupa alamat email yang valid.',
            'email.max' => 'Email maksimal 100 karakter.',
            'website.string' => 'Website harus berupa teks.',
            'website.max' => 'Website maksimal 100 karakter.',
            'no_akta.string' => 'Nomor akta harus berupa teks.',
            'no_akta.max' => 'Nomor akta maksimal 50 karakter.',
            'tanggal_akta.date' => 'Tanggal akta harus berupa tanggal yang valid.',
            'no_pengesahan.string' => 'Nomor pengesahan harus berupa teks.',
            'no_pengesahan.max' => 'Nomor pengesahan maksimal 50 karakter
            .',
            'tanggal_pengesahan.date' => 'Tanggal pengesahan harus berupa tanggal yang valid.',
            'logo.file' => 'Logo harus berupa file.',
            'logo.mimes' => 'Logo harus berupa file dengan format jpg, jpeg, png, svg, atau webp.',
            'logo.max' => 'Ukuran logo maksimal 2 MB.',
            'status.required' => 'Status wajib diisi.',
            'status.in' => 'Status harus salah satu dari: aktif, nonaktif.',
        ];
    }
}

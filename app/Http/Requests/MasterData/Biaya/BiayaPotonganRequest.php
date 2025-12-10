<?php

namespace App\Http\Requests\MasterData\Biaya;

use Illuminate\Foundation\Http\FormRequest;

class BiayaPotonganRequest extends FormRequest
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

        $rules = [
            'urutan' => 'required|integer|min:1',
            'nama' => 'required|string|max:255',
            'jenis_transaksi' => 'required|integer|in:0,1',
            'baris' => 'required|integer',
            'tampilkan_detail' => 'required|integer|in:0,1',
            'denda' => 'required|integer|in:0,1',
            'jumlah_default' => 'nullable|numeric|min:0',
            'besar_default' => 'nullable|numeric|min:0',
            'potong_beasiswa' => 'required|integer|in:0,1',
            'penambahan_bipot' => 'required|integer|in:0,1',
            'status' => 'required|integer|in:0,1',
            'keterangan' => 'nullable|string',
            'm_rekening_id' => 'required|exists:m_rekening,id',
        ];

        if ($method === 'POST') {
            // Add unique validation for nama on create
            $rules['nama'] = 'required|string|max:255|unique:m_biaya_potongan,nama';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            // Add unique validation for nama on update, excluding current record
            $biayaId = $this->route('biaya') ? $this->route('biaya')->id : null;
            // dd($biayaId);
            $rules['nama'] = 'required|string|max:255|unique:m_biaya_potongan,nama,'.$biayaId;
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'urutan.required' => 'Kolom urutan tidak boleh kosong.',
            'urutan.integer' => 'Kolom urutan harus berupa angka.',
            'urutan.min' => 'Kolom urutan minimal 1.',
            'nama.required' => 'Kolom nama tidak boleh kosong.',
            'nama.unique' => 'Nama biaya/potongan sudah digunakan.',
            'nama.max' => 'Kolom nama maksimal 255 karakter.',
            'jenis_transaksi.required' => 'Kolom jenis transaksi tidak boleh kosong.',
            'jenis_transaksi.integer' => 'Kolom jenis transaksi harus berupa angka.',
            'jenis_transaksi.in' => 'Kolom jenis transaksi harus 0 (Potongan) atau 1 (Biaya).',
            'baris.required' => 'Kolom baris tidak boleh kosong.',
            'baris.integer' => 'Kolom baris harus berupa angka.',
            'tampilkan_detail.required' => 'Kolom tampilkan detail tidak boleh kosong.',
            'tampilkan_detail.integer' => 'Kolom tampilkan detail harus berupa angka.',
            'tampilkan_detail.in' => 'Kolom tampilkan detail harus 0 (Tidak) atau 1 (Ya).',
            'denda.required' => 'Kolom denda tidak boleh kosong.',
            'denda.integer' => 'Kolom denda harus berupa angka.',
            'denda.in' => 'Kolom denda harus 0 (Tidak) atau 1 (Ya).',
            'jumlah_default.numeric' => 'Kolom jumlah default harus berupa angka.',
            'jumlah_default.min' => 'Kolom jumlah default tidak boleh kurang dari 0.',
            'besar_default.numeric' => 'Kolom besar default harus berupa angka.',
            'besar_default.min' => 'Kolom besar default tidak boleh kurang dari 0.',
            'potong_beasiswa.required' => 'Kolom potong beasiswa tidak boleh kosong.',
            'potong_beasiswa.integer' => 'Kolom potong beasiswa harus berupa angka.',
            'potong_beasiswa.in' => 'Kolom potong beasiswa harus 0 (Tidak) atau 1 (Ya).',
            'penambahan_bipot.required' => 'Kolom penambahan bipot tidak boleh kosong.',
            'penambahan_bipot.integer' => 'Kolom penambahan bipot harus berupa angka.',
            'penambahan_bipot.in' => 'Kolom penambahan bipot harus 0 (Tidak) atau 1 (Ya).',
            'status.required' => 'Kolom status tidak boleh kosong.',
            'status.integer' => 'Kolom status harus berupa angka.',
            'status.in' => 'Kolom status harus 0 (Tidak Aktif) atau 1 (Aktif).',
            'm_rekening_id.required' => 'Kolom rekening tidak boleh kosong.',
            'm_rekening_id.exists' => 'Rekening yang dipilih tidak valid.',
        ];
    }

    /**
     * Get validated data with default values for store operation
     */
    public function getValidatedDataForStore(): array
    {
        $data = $this->validated();

        return array_merge($data, [
            'baris' => $data['baris'] ?? 0,
            'jumlah_default' => $data['jumlah_default'] ?? 0,
            'besar_default' => $data['besar_default'] ?? 0,
            'created_by' => auth()->id(),
        ]);
    }

    /**
     * Get validated data with default values for update operation
     */
    public function getValidatedDataForUpdate(): array
    {
        $data = $this->validated();

        return array_merge($data, [
            'baris' => $data['baris'] ?? 0,
            'jumlah_default' => $data['jumlah_default'] ?? 0,
            'besar_default' => $data['besar_default'] ?? 0,
            'updated_by' => auth()->id(),
        ]);
    }
}

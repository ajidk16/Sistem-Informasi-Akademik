<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class IpAddressRequest extends FormRequest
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
            $rules['ipAddress'] = 'required|unique:ip_address,ip_address';
            $rules['kode'] = 'required|string|max:255|unique:ip_address,kode';
            $rules['keterangan'] = 'required|string';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $id = $this->route('ip_address') ? $this->route('ip_address')->id : $this->ip_address->id ?? null;
            $rules['ipAddress'] = 'required|unique:ip_address,ip_address,'.$id;
            $rules['kode'] = 'required|string|max:255|unique:ip_address,kode,'.$id;
            $rules['keterangan'] = 'nullable|string';
            $rules['status'] = 'required|in:aktif,nonaktif';
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'ip_address.required' => 'Kolom IP Address tidak boleh kosong.',
            'ip_address.unique' => 'IP Address sudah digunakan.',
            'ip_address.ipv4' => 'Format IP Address tidak valid.',
            'kode.required' => 'Kolom kode tidak boleh kosong.',
            'kode.unique' => 'Kolom kode sudah digunakan.',
            'status.required' => 'Status harus diisi.',
            'status.in' => 'Status harus aktif atau nonaktif.',
        ];
    }
}

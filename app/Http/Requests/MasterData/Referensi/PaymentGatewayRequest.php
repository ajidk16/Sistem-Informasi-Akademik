<?php

namespace App\Http\Requests\MasterData\Referensi;

use Illuminate\Foundation\Http\FormRequest;

class PaymentGatewayRequest extends FormRequest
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
            $rules['kode'] = 'required|unique:m_payment_gateway,kode';
            $rules['name'] = 'required';
            $rules['type'] = 'required';
            $rules['url'] = 'required';
            $rules['merchant_id'] = 'required';
            $rules['server_key'] = 'required';
            $rules['client_key'] = 'required';
            $rules['kampus_id'] = 'required';
            $rules['keterangan'] = 'nullable|string|max:255';
            $rules['status'] = 'required|in:aktif,nonaktif';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            $rules['kode'] = 'required';
            $rules['name'] = 'required';
            $rules['type'] = 'required';
            $rules['url'] = 'required';
            $rules['merchant_id'] = 'required';
            $rules['server_key'] = 'required';
            $rules['client_key'] = 'required';
            $rules['kampus_id'] = 'required';

            $rules['keterangan'] = 'nullable|string|max:255';
            $rules['status'] = 'required|in:aktif,nonaktif';
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'kode.required' => 'Kode Payment Gateway harus diisi.',
            'kode.max' => 'Kode Payment Gateway maksimal 255 karakter.',
            'kode.unique' => 'Kode Payment Gateway sudah digunakan.',
            'nama.required' => 'Nama Payment Gateway harus diisi.',
            'nama.max' => 'Nama Payment Gateway maksimal 255 karakter.',
        ];
    }
}

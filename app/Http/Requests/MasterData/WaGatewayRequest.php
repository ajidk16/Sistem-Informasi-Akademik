<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class WaGatewayRequest extends FormRequest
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
            'url' => 'required',
            'id_device' => 'required|string|max:255',
            'token' => 'required|string|max:255',
            'phone' => 'required|string|max:255',
            'footer' => 'required|string|max:255',
            'status' => 'required|in:aktif,nonaktif',
            'konfirmasi_wa' => 'required|in:aktif,nonaktif',
        ];
    }

    public function messages(): array
    {
        return [
            'url.required' => 'URL is required.',
            'id_device.required' => 'ID Device is required.',
            'token.required' => 'Token is required.',
            'phone.required' => 'Phone number is required.',
            'footer.required' => 'Footer is required.',
            'status.required' => 'Status is required.',
            'status.in' => 'Status must be either "aktif" or "nonaktif".',
            'konfirmasi_wa.required' => 'Konfirmasi WA is required.',
            'konfirmasi_wa.in' => 'Konfirmasi WA must be either "aktif" or "nonaktif".',
        ];
    }
}

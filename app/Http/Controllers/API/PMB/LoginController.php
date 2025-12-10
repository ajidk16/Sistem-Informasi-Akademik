<?php

namespace App\Http\Controllers\API\PMB;

use App\Helpers\ResponseFormatter;
use App\Http\Controllers\Controller;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;

#[Group('Authentication')]
class LoginController extends Controller
{
    /**
     * Login.
     *
     * Jenjang.
     */
    public function index(Request $request)
    {
        // Implement your login logic here
        // For example, you can validate the request and authenticate the user
        $request->validate([
            'username' => 'required',
            'password' => 'required',
        ]);

        if (env('APP_DEBUG') === false) {
            $response = Http::asForm()->post(config('services.recaptcha.url'), [
                'secret'   => config('services.recaptcha.secret_key'),
                'response' => $request->token,
            ]);
            $json = $response->json();
            if (empty($json['success']) || !isset($json['score'])) {
                return ResponseFormatter::error( ' Token Captcha Coba lagi', 400);

            }
        }

        $user = User::where('username', $request->username)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('pmb-token')->plainTextToken;
        $pmb_formulir = DB::table('pmb_formulir')
            ->where('noaplikan', $user->username)
            ->leftJoin('m_setup_formulir_pmb', 'pmb_formulir.setup_pmb_formulir_id', '=', 'm_setup_formulir_pmb.id')
            ->leftJoin('trx_pembayaran', 'pmb_formulir.id', '=', 'trx_pembayaran.pmb_id')
            ->select('pmb_formulir.*', 'm_setup_formulir_pmb.nama as nama_formulir', 'trx_pembayaran.no_trx as no_invoice', 'trx_pembayaran.status as status_pembayaran','trx_pembayaran.snap_token')
            ->first();



        return response()->json([
            'user' => $user,
            'token' => $token,
            'data' => $pmb_formulir,
        ]);
    }
}

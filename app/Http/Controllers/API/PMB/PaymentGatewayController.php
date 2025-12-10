<?php

namespace App\Http\Controllers\API\PMB;

use App\Http\Controllers\Controller;
use App\Models\KaPmb\SetupPmb\FormulirPmb;
use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use App\Models\Pmb\Biodata;
use App\Models\Trx\Pembayaran;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Midtrans\Snap;
use Illuminate\Support\Str;
class PaymentGatewayController extends Controller
{
    protected $request;
    public function __construct(Request $request)
    {
        $this->request = $request;
        // Set midtrans configuration
        \Midtrans\Config::$serverKey    = config('services.midtrans.serverKey');
        \Midtrans\Config::$isProduction = config('services.midtrans.isProduction');
        \Midtrans\Config::$isSanitized  = config('services.midtrans.isSanitized');
        \Midtrans\Config::$is3ds        = config('services.midtrans.is3ds');
    }

    public static function store($pmb)
    {
        \Midtrans\Config::$serverKey    = config('services.midtrans.serverKey');
        \Midtrans\Config::$isProduction = config('services.midtrans.isProduction');
        \Midtrans\Config::$isSanitized  = config('services.midtrans.isSanitized');
        \Midtrans\Config::$is3ds        = config('services.midtrans.is3ds');
        DB::transaction(function() use ($pmb) {

            /**
             * algorithm create no invoice
             */
            $period = date('Ym');           // 202508
            $prefix = "INV-{$period}-";
            $latest = Pembayaran::where('no_trx', 'like', $prefix.'%')
                ->orderByDesc('no_trx')
                ->value('no_trx');
            $next = $latest
                ? ((int) substr($latest, -4)) + 1
                : 1;

            $pmb_new = DB::table('pmb_formulir')
                ->where('id', $pmb)
                ->first();
            $no_invoice = sprintf('%s%04d', $prefix, $next);
            $formulir = FormulirPmb::find($pmb_new->setup_pmb_formulir_id);
            $biodata = Biodata::find($pmb_new->biodata_id);
            $gelombang = SetupGelombangPmb::find($formulir->gelombang_id);
            $invoice = Pembayaran::create([
                'no_trx' => $no_invoice,
                'formulir_pmb_id' => $pmb_new->setup_pmb_formulir_id,
                'kampus_id' => $pmb_new->kampus_id,
//                'tahun_id' => $this->request->formulir_pmb_id,
                'pmb_id' => $pmb_new->id,
                'tanggal' => date('Y-m-d'),
                'jumlah' => $formulir->harga,
                'status' => "pending",
//                'keterangan' => $this->request->formulir_pmb_id,
                'print' => 0,
//                'created_by' => $this->request->formulir_pmb_id,
//                'updated_by' => $this->request->formulir_pmb_id,
                'metode_pembayaran' => "midtrans",
            ]);

            $pembayaran_detail = $invoice->detailPembayaran()->create([
                'trx_pembayaran_id' => $invoice->id,
                'bipot_mahasiswa_id' => 1,
                'bipot_id' => 1,
                'jumlah' => $formulir->harga,
                'keterangan' => "Pembayaran Formulir PMB Gelombang {$gelombang->nama}",
                'status' => 0,
            ]);



            // Buat transaksi ke midtrans kemudian save snap tokennya.
            $payload = [
                'transaction_details' => [
                    'order_id'      => $invoice->no_trx,
                    'gross_amount'  => $invoice->jumlah,
                ],
                'customer_details' => [
                    'first_name'       => $biodata->nama,
                    'email'            => $biodata->email,
                    'phone'            => $invoice->whatsapp,
                ]
            ];

            //create snap token
            $snapToken = Snap::getSnapToken($payload);
            $invoice->snap_token = $snapToken;
            $invoice->save();

//            $this->response['snap_token'] = $snapToken;


        });

        return response()->json([
            'success' => true,
            'message' => 'Order Successfully',
            'data'    => $pmb
        ]);

    }
}

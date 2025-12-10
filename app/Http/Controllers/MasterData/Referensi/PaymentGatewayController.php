<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\PaymentGatewayRequest;
use App\Models\MasterData\Referensi\PaymentGateway;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PaymentGatewayController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.payment-gateway.index', only: ['index']),
            new Middleware('permission:master-data.referensi.payment-gateway.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.payment-gateway.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.payment-gateway.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $paymentGateway = PaymentGateway::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/referensi/payment-gateway/index', [
            'paymentGateway' => $paymentGateway,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(PaymentGatewayRequest $request)
    {

        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        PaymentGateway::create($data);

        return back();
    }

    public function update(PaymentGatewayRequest $request, PaymentGateway $paymentGateway)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $paymentGateway->update($data);

        return back();
    }

    public function destroy(PaymentGateway $paymentGateway)
    {
        $paymentGateway->delete();

        return back();
    }
}

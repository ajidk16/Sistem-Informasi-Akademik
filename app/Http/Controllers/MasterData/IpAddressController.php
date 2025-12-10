<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\IpAddressRequest;
use App\Models\MasterData\IpAddress;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class IpAddressController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.ip-address.index', only: ['index']),
            new Middleware('permission:master-data.ip-address.create', only: ['create', 'store']),
            new Middleware('permission:master-data.ip-address.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.ip-address.delete', only: ['destroy']),
        ];
    }

    // Implement other methods like index, create, store, edit, update, destroy as needed
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // Get IP addresses
        $ipAddresses = IpAddress::select('id', 'kode', 'ip_address', 'keterangan', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/ip-address/index', [
            'ipAddresses' => $ipAddresses,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(IpAddressRequest $request)
    {
        $data = $request->validated();

        $data['ip_address'] = $request->ipAddress;
        $data['created_by'] = auth()->id();
        // Create IP Address
        IpAddress::create($data);

        return back();
    }

    public function update(IpAddressRequest $request, IpAddress $ip_address)
    {
        // Update IP Address
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $data['ip_address'] = $request->ipAddress;
        $ip_address->update($data);

        return back();
    }

    public function destroy(IpAddress $ip_address)
    {
        // Delete IP Address
        $ip_address->delete();

        return back();
    }
}

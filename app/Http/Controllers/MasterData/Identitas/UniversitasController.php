<?php

namespace App\Http\Controllers\MasterData\Identitas;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\GoogleCaptchaRequest;
use App\Http\Requests\MasterData\UniversitasRequest;
use App\Http\Requests\MasterData\WaGatewayRequest;
use App\Models\MasterData\GoogleRecaptcha;
use App\Models\MasterData\Universitas;
use App\Models\MasterData\WaGateway;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UniversitasController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $universitas = Universitas::latest()
            ->search()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/identitas/index', [
            'universitas' => $universitas,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('master-data/identitas/universitas/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UniversitasRequest $request)
    {
        $data = $request->validated();
        // Ambil file logo dari request, bukan dari validated
        if ($request->hasFile('logo')) {
            $file = $request->file('logo');
            $filename = time().'_'.$file->getClientOriginalName();
            $path = $file->storeAs('universitas/logo', $filename, 'public');
            $data['logo'] = $path;
        }

        Universitas::create($data);

        return redirect()->route('master-data.identitas.universitas.index')
            ->with('success', 'Universitas created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $universitas = Universitas::findOrFail($id);

        return inertia('master-data/identitas/universitas/edit', ['universitas' => $universitas]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UniversitasRequest $request, $id)
    {
        // UniversitasRequest
        $universitas = Universitas::findOrFail($id);
        // dd($request->all());
        $data = $request->validated();
        // Handle file upload for logo jika ada file baru
        if ($request->hasFile('logo')) {
            // Hapus file lama jika ada
            if ($universitas->logo && Storage::disk('public')->exists($universitas->logo)) {
                Storage::disk('public')->delete($universitas->logo);
            }
            $file = $request->file('logo');
            $filename = time().'_'.$file->getClientOriginalName();
            $path = $file->storeAs('universitas/logo', $filename, 'public');
            $data['logo'] = $path;
        } else {
            // Jika tidak upload logo baru, jangan update kolom logo
            unset($data['logo']);
        }

        $universitas->update($data);

        return to_route('master-data.identitas.universitas.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        // Logic to delete the university data
    }

    public function googleCaptcha()
    {

        $googleRecaptcha = GoogleRecaptcha::first();

        return inertia('master-data/identitas/google-captcha', [
            'google_captcha' => $googleRecaptcha,

        ]);
    }

    public function googleCaptchaStore(GoogleCaptchaRequest $request)
    {

        $data = $request->validated();
        GoogleRecaptcha::updateOrCreate(
            ['id' => 1], // Assuming only one record exists
            $data
        );

        return back();
    }

    public function waGateway()
    {

        $wa_gateway = WaGateway::first();

        return inertia('master-data/identitas/wa-gateway', [
            'wa_gateway' => $wa_gateway,
        ]);
    }

    public function waGatewayStore(WaGatewayRequest $request)
    {

        $data = $request->validated();
        WaGateway::updateOrCreate(
            ['id' => 1], // Assuming only one record exists
            $data
        );

        return back();
    }
}

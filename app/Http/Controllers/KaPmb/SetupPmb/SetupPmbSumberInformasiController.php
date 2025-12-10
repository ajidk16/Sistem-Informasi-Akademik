<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\SumberInformasiExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\SetupPmbSumberInformasiRequest;
use App\Models\KaPmb\SetupPmb\SetupPmbSumberInformasi;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class SetupPmbSumberInformasiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.sumber-informasi.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.sumber-informasi.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.sumber-informasi.show', only: ['show']),
            new Middleware('permission:kapmb.setup-pmb.sumber-informasi.update', only: ['update']),
            new Middleware('permission:kapmb.setup-pmb.sumber-informasi.delete', only: ['destroy']),
        ];
    }

    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = SetupPmbSumberInformasi::query();

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return inertia('kapmb/setup-pmb/sumber-informasi/index', [
            'setupPmb' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(SetupPmbSumberInformasiRequest $request)
    {

        $data = $request->validated();
        $data['created_by'] = Auth::id();
        SetupPmbSumberInformasi::create($data);

        return back();
    }

    public function update(SetupPmbSumberInformasiRequest $request, $id)
    {
        $validated = $request->validated();
        $item = SetupPmbSumberInformasi::findOrFail($id);
        $item->update($validated);

        return back();
    }

    public function excel()
    {
        $filename = 'sumber-informasi' . date('Ymd_His') . '.xlsx';
        return Excel::download(new SumberInformasiExport, $filename);
    }

    public function csv()
    {
        $filename = 'sumber-informasi' . date('Ymd_His') . '.csv';
        return Excel::download(new SumberInformasiExport, $filename, \Maatwebsite\Excel\Excel::CSV);
    }

    public function pdf()
    {
        $sumberInformasi = SetupPmbSumberInformasi::orderBy('kode')->get();

        $html = view('pages.exports.kapmb.setup-pmb.sumber-informasi', compact('sumberInformasi'))->render();
        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $sumberInformasi = SetupPmbSumberInformasi::orderBy('kode')->get();

        return view('pages.exports.kapmb.setup-pmb.sumber-informasi', compact('sumberInformasi'));
    }

    public function copy()
    {
        $sumberInformasi = SetupPmbSumberInformasi::orderBy('kode')->get();

        return response()->json($sumberInformasi);
    }
}

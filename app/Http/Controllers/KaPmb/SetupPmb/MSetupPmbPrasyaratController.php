<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\PrasyaratFormulirExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\SetupPmbPrasyaratRequest;
use App\Models\KaPmb\SetupPmb\MSetupPmbPrasyarat;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class MSetupPmbPrasyaratController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.prasyarat-formulir.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.prasyarat-formulir.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.prasyarat-formulir.update', only: ['edit', 'update']),
        ];
    }

    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $prasyarat = MSetupPmbPrasyarat::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // dd($prasyarat);
        return inertia('kapmb/setup-pmb/prasyarat-formulir/index', [
            'prasyarat' => $prasyarat,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'search' => request()->input('search', ''),
        ]);
    }

    public function store(SetupPmbPrasyaratRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();

        MSetupPmbPrasyarat::create($data);

        return back();
    }

    public function update(SetupPmbPrasyaratRequest $request, string $id)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();

        $prasyarat = MSetupPmbPrasyarat::findOrFail($id);
        $prasyarat->update($data);

        return back();
    }

    public function excel()
    {
        $filename = 'prasyarat-formulir' . date('Ymd_His') . '.xlsx';
        return Excel::download(new PrasyaratFormulirExport, $filename);
    }

    public function csv()
    {
        $filename = 'prasyarat-formulir' . date('Ymd_His') . '.csv';
        return Excel::download(new PrasyaratFormulirExport, $filename, \Maatwebsite\Excel\Excel::CSV);
    }

    public function pdf()
    {
        $prasyarat = MSetupPmbPrasyarat::orderBy('created_at', 'desc')->get();
        $html = view('pages.exports.kapmb.setup-pmb.prasyarat-formulir', compact('prasyarat'))->render();

        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $prasyarat = MSetupPmbPrasyarat::orderBy('created_at', 'desc')->get();

        return view('pages.exports.kapmb.setup-pmb.prasyarat-formulir', compact('prasyarat'));
    }

    public function copy()
    {
        $prasyarat = MSetupPmbPrasyarat::orderBy('created_at', 'desc')->get();

        return response()->json($prasyarat);
    }
}

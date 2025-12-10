<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\FormulirPmbExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\FormulirPmbRequest;
use App\Models\KaPmb\SetupPmb\FormulirPmb;
use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\Jenjang;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class FormulirPmbController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.formulir-pmb.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.formulir-pmb.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.formulir-pmb.update', only: ['edit', 'update']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = FormulirPmb::query()->search();

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);
        $gelombang = SetupGelombangPmb::query()->active()->get();
        $program = Program::query()->active()->get();
        $jenjang = Jenjang::query()->active()->get();

        // return $data;
        return inertia('kapmb/setup-pmb/formulir-pmb/index', [
            'formulirPmb' => $data,
            'currentPage' => $currentPage,
            'gelombang' => $gelombang,
            'program' => $program,
            'jenjang' => $jenjang,
            'perPage' => $perPage,
        ]);
    }

    public function store(FormulirPmbRequest $request)
    {
        $validated = $request->validated();

        $validated['syarat'] = isset($validated['syarat']) ? json_encode($validated['syarat']) : '{}';
        $validated['created_by'] = Auth::id();

        FormulirPmb::create($validated);

        return to_route('kapmb.setup-pmb.formulir-pmb.index');
    }

    public function update(FormulirPmbRequest $request, FormulirPmb $formulirPmb)
    {

        $validated = $request->validated();
        $validated['syarat'] = isset($validated['syarat']) ? json_encode($validated['syarat']) : '{}';
        $validated['updated_by'] = Auth::id();

        $formulirPmb->update($validated);

        return to_route('kapmb.setup-pmb.formulir-pmb.index');
    }

    public function excel()
    {
        $filename = 'formulir-pmb' . date('Ymd_His') . '.xlsx';
        return Excel::download(new FormulirPmbExport, $filename);
    }

    public function csv()
    {
        $filename = 'formulir-pmb' . date('Ymd_His') . '.csv';
        return Excel::download(new FormulirPmbExport, $filename, \Maatwebsite\Excel\Excel::CSV);
    }

    public function pdf()
    {
        $prasyarat = FormulirPmb::orderBy('nama', 'desc')->get();
        $html = view('pages.exports.kapmb.setup-pmb.formulir-pmb', compact('prasyarat'))->render();

        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $prasyarat = FormulirPmb::orderBy('nama', 'desc')->get();

        return view('pages.exports.kapmb.setup-pmb.formulir-pmb', compact('prasyarat'));
    }

    public function copy()
    {
        $prasyarat = FormulirPmb::orderBy('nama', 'desc')->get();

        return response()->json($prasyarat);
    }
}

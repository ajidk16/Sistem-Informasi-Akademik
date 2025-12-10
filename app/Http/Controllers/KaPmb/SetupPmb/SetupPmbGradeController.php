<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\PmbGradeExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\SetupPmbGradeRequest;
use App\Models\KaPmb\SetupPmb\SetupPmbGrade;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class SetupPmbGradeController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.grades.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.grades.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.grades.update', only: ['edit', 'update']),

        ];
    }

    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $grades = SetupPmbGrade::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('kapmb/setup-pmb/grades/index', [
            'grades' => $grades,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'search' => request()->input('search', ''),
        ]);
    }

    public function store(SetupPmbGradeRequest $request)
    {
        $data = $request->validated();

        SetupPmbGrade::create($data);

        return back();
    }

    public function update(SetupPmbGradeRequest $request, string $id)
    {
        $data = $request->validated();

        $grade = SetupPmbGrade::findOrFail($id);

        $grade->update($data);

        return back();
    }

    public function excel()
    {
        $filename = 'pmb-grade' . date('Ymd_His') . '.xlsx';
        return Excel::download(new PmbGradeExport, $filename);
    }

    public function csv()
    {
        $filename = 'pmb-grade' . date('Ymd_His') . '.csv';
        return Excel::download(new PmbGradeExport, $filename, \Maatwebsite\Excel\Excel::CSV);
    }

    public function pdf()
    {
        $pmbGrade = SetupPmbGrade::orderBy('grade', 'desc')->get();
        $html = view('pages.exports.kapmb.setup-pmb.pmb-grade', compact('pmbGrade'))->render();

        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $pmbGrade = SetupPmbGrade::orderBy('grade', 'desc')->get();

        return view('pages.exports.kapmb.setup-pmb.pmb-grade', compact('pmbGrade'));
    }

    public function copy()
    {
        $pmbGrade = SetupPmbGrade::orderBy('grade', 'desc')->get();

        return response()->json($pmbGrade);
    }
}

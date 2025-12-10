<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\StatusAwalExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\StoreSetupPmbStatusAwalRequest;
use App\Http\Requests\KaPmb\Setup\UpdateSetupPmbStatusAwalRequest;
use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use App\Repositories\KaPmb\SetupPmb\SetupPmbRepository;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class SetupPmbStatusAwalController extends Controller implements HasMiddleware
{
    protected $setupPmbRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.status-awal.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.status-awal.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.status-awal.update', only: ['edit', 'update']),
        ];
    }

    public function __construct(SetupPmbRepository $setupPmbRepository)
    {
        $this->setupPmbRepository = $setupPmbRepository;
    }

    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);
        $statusAwal = $this->setupPmbRepository->getStatusAwal();

        return inertia('kapmb/setup-pmb/status-awal/index', [
            'statusAwal' => $statusAwal,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'search' => request()->input('search', ''),
        ]);
    }

    public function store(StoreSetupPmbStatusAwalRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();

        SetupPmbStatusAwal::create($data);

        return back();
    }

    public function update(UpdateSetupPmbStatusAwalRequest $request, string $id)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();

        $statusAwal = SetupPmbStatusAwal::findOrFail($id);
        $statusAwal->update($data);

        return back();
    }

    public function excel()
    {
        $filename = 'status-awal' . date('Ymd_His') . '.xlsx';
        return Excel::download(new StatusAwalExport, $filename);
    }

    public function csv()
    {
        $filename = 'status-awal' . date('Ymd_His') . '.csv';
        return Excel::download(new StatusAwalExport, $filename, \Maatwebsite\Excel\Excel::CSV);
    }

    public function pdf()
    {
        $statusAwal = SetupPmbStatusAwal::orderBy('nama', 'desc')->get();
        $html = view('pages.exports.kapmb.setup-pmb.status-awal', compact('statusAwal'))->render();

        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $statusAwal = SetupPmbStatusAwal::orderBy('nama', 'desc')->get();

        return view('pages.exports.kapmb.setup-pmb.status-awal', compact('statusAwal'));
    }

    public function copy()
    {
        $statusAwal = SetupPmbStatusAwal::orderBy('nama', 'desc')->get();

        return response()->json($statusAwal);
    }
}

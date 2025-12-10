<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\DaftarPresenterExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\SetupPmbDaftarPresenterRequest;
use App\Models\KaPmb\SetupPmb\SetupDaftarPresenter;
use App\Models\MasterData\Kampus;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Facades\Excel;
use Maatwebsite\Excel\Excel as ExcelExcel;
use Mpdf\Mpdf;

class SetupDaftarPresenterController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.daftar-presenter.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.daftar-presenter.create', only: ['store']),
            new Middleware('permission:kapmb.setup-pmb.daftar-presenter.update', only: ['edit', 'update']),

        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $query = SetupDaftarPresenter::with('kampus');
        // $kampusList = Kampus::where('status', 1)->get();

        // Filter by kampus if provided
        if ($request->filled('kampus_id')) {
            $query->byKampus($request->kampus_id);
        }

        // Filter by status if provided
        if ($request->filled('status')) {
            $query->where('status', $request->status === 'active' ? 0 : 1);
        }

        // Search functionality
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        $presenters = $query->orderBy('kode')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('kapmb/setup-pmb/daftar-presenter/index', [
            'presenters' => $presenters,
            'kampusList' => Kampus::select('id', 'nama')->where('status', true)->get(),
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(SetupPmbDaftarPresenterRequest $request)
    {
        try {
            DB::beginTransaction();

            $data = $request->validated();
            $data['created_by'] = Auth::id();
            $data['updated_by'] = Auth::id();

            SetupDaftarPresenter::create($data);

            DB::commit();

            return back();
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error creating dagftar presenter PMB: ' . $e->getMessage());

            return back();
        }
    }

    public function update(SetupPmbDaftarPresenterRequest $request, string $id)
    {
        try {
            $data = $request->validated();

            $presenter = SetupDaftarPresenter::findOrFail($id);
            $presenter->update($data);

            return back();
        } catch (\Exception $e) {
            Log::error('Error updating daftar presenter PMB: ' . $e->getMessage());

            return back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    public function excel()
    {
        $filename = 'daftar-presenter-pmb-' . date('Ymd_His') . '.xlsx';
        return Excel::download(new DaftarPresenterExport, $filename);
    }

    public function csv()
    {
        $filename = 'daftar-presenter-pmb-' . date('Ymd_His') . '.csv';
        return Excel::download(new DaftarPresenterExport, $filename, ExcelExcel::CSV);
    }

    public function pdf()
    {
        $daftarPresenter = SetupDaftarPresenter::orderBy('kode')->get();

        $html = view('pages.exports.kapmb.setup-pmb.daftar-presenter', compact('daftarPresenter'))->render();
        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);

        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $daftarPresenter = SetupDaftarPresenter::orderBy('kode')->get();
        return view('pages.exports.kapmb.setup-pmb.daftar-presenter', compact('daftarPresenter'));
    }

    public function copy()
    {
        $daftarPresenter = SetupDaftarPresenter::orderBy('kode')->get();
        return response()->json($daftarPresenter);
    }
}

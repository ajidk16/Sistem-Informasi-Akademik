<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Exports\Kapmb\SetupPMB\GelombangExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\KaPmb\Setup\SetupGelombangPmbRequest;
use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Excel as ExcelExcel;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class SetupPmbGelombangController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.gelombang.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.gelombang.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.gelombang.update', only: ['edit', 'update']),
            new Middleware('permission:kapmb.setup-pmb.gelombang.delete', only: ['destroy']),
            new Middleware('permission:kapmb.setup-pmb.gelombang.show', only: ['show']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $query = SetupGelombangPmb::query();

        // Filter by year if provided
        if ($request->has('tahun') && $request->tahun) {
            $query->where('tahun', $request->tahun);
        }

        // Filter by status if provided
        if ($request->has('status') && $request->status !== '') {
            $query->where('status', $request->status === 'true');
        }

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('kode', 'like', "%{$search}%")
                    ->orWhere('nama', 'like', "%{$search}%");
            });
        }

        $gelombangPmb = $query->orderBy('tahun', 'desc')
            ->orderBy('urutan')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('kapmb/setup-pmb/gelombang/index', [
            'gelombang' => $gelombangPmb,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('kapmb/setup-pmb/gelombang/create', [
            'title' => 'Create PMB Gelombang',
            'description' => 'Create a new PMB Gelombang configuration.',
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(SetupGelombangPmbRequest $request)
    {
        try {
            // Process the validated data
            $data = $request->validated();

            $dateRanges = [
                'tgl_pmb',
                'tgl_usm',
                'tgl_registrasi',
                'tgl_pembayaran',
            ];

            foreach ($dateRanges as $field) {
                if (
                    isset($data[$field]['from']) && ! empty($data[$field]['from']) &&
                    isset($data[$field]['to']) && ! empty($data[$field]['to'])
                ) {
                    $data[$field . '_from'] = $data[$field]['from'];
                    $data[$field . '_to'] = $data[$field]['to'];
                } else {
                    $data[$field . '_from'] = null;
                    $data[$field . '_to'] = null;
                }
                unset($data[$field]);
            }

            // Create the record
            $result = SetupGelombangPmb::create($data);

            // return to_route('kapmb.setup-pmb.gelombang.index');
        } catch (\Exception $e) {
            return to_route('kapmb.setup-pmb.gelombang.create')
                ->withInput()
                ->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(SetupGelombangPmb $gelombang)
    {
        return inertia('kapmb/setup-pmb/gelombang/show', [
            'title' => 'Detail Gelombang PMB',
            'description' => 'Lihat detail lengkap gelombang PMB.',
            'gelombang' => $gelombang,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(SetupGelombangPmb $gelombang)
    {

        return inertia('kapmb/setup-pmb/gelombang/edit', [
            'title' => 'Edit Gelombang PMB',
            'description' => 'Edit pengaturan gelombang PMB.',
            'gelombang' => $gelombang,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(SetupGelombangPmbRequest $request, SetupGelombangPmb $gelombang)
    {
        try {
            // Process the validated data
            $data = $request->validated();

            // Add updated_by
            $data['updated_by'] = Auth::id();

            $dateRanges = [
                'tgl_pmb',
                'tgl_usm',
                'tgl_registrasi',
                'tgl_pembayaran',
            ];

            foreach ($dateRanges as $field) {
                if (
                    isset($data[$field]['from']) && ! empty($data[$field]['from']) &&
                    isset($data[$field]['to']) && ! empty($data[$field]['to'])
                ) {
                    $data[$field . '_from'] = $data[$field]['from'];
                    $data[$field . '_to'] = $data[$field]['to'];
                } else {
                    $data[$field . '_from'] = null;
                    $data[$field . '_to'] = null;
                }
                unset($data[$field]);
            }

            // dd($data);

            // Update the record
            $gelombang->update($data);

            return to_route('kapmb.setup-pmb.gelombang.index')
                ->with('success', 'Gelombang PMB berhasil diperbarui.');
        } catch (\Exception $e) {
            Log::error('Error updating gelombang PMB: ' . $e->getMessage());

            return redirect()
                ->back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SetupGelombangPmb $gelombang)
    {
        try {
            $gelombang->delete();

            return to_route('kapmb.setup-pmb.gelombang.index');
        } catch (\Exception $e) {
            return to_route('kapmb.setup-pmb.gelombang.index');
        }
    }

    public function export()
    {
        $fileName = 'gelombang-pmb-' . date('Ymd_His') . '.xlsx';
        return Excel::download(new GelombangExport, $fileName);
        // return Excel::download(new MahasiswaBaruExport($request), 'Mahasiswa-Baru.xlsx');
    }

    public function csv()
    {
        $fileName = 'gelombang-pmb-' . date('Ymd_His') . '.csv';
        return Excel::download(new GelombangExport, $fileName, ExcelExcel::CSV);
    }

    public function pdf()
    {
        $gelombangs = SetupGelombangPmb::orderBy('tahun', 'desc')->orderBy('urutan')->get();

        $html = view('pages.exports.kapmb.setup-pmb.gelombang', compact('gelombangs'))->render();
        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);
        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $gelombangs = SetupGelombangPmb::orderBy('tahun', 'desc')->orderBy('urutan')->get();
        return view('pages.exports.kapmb.setup-pmb.gelombang', compact('gelombangs'));
    }

    public function copy()
    {
        $gelombangs = SetupGelombangPmb::orderBy('tahun', 'desc')->orderBy('urutan')->get();
        return response()->json($gelombangs);
    }
}

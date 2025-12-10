<?php

namespace App\Http\Controllers\Prodi;

use App\Exports\Prodi\BeasiswaExport;
use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Referensi\BiayaStudi;
use App\Models\Pmb\Biodata;
use App\Models\Pmb\BiodataRekening;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Inertia\Response;
use Maatwebsite\Excel\Excel as ExcelExcel;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class BeasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.beasiswa.index', only: ['index']),
            new Middleware('permission:prodi.beasiswa.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.beasiswa.create', only: ['create', 'store']),
        ];
    }

    public function index(Request $request): Response
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $biayaStudi = BiayaStudi::query()
            ->select('id', 'kode', 'nama')
            ->where('beasiswa', true)
            ->where('status', true)
            ->orderBy('nama')
            ->get();

        // biaya_id=4&kampus_id=1&mahasiswa_id=7&prodi_id=1&status_mhs_id=1&tahun_id=1
        $data = Mahasiswa::query()
            ->with([
                'biodata',
                'prodi',
                'program',
                'status_mahasiswa',
                'biodataRekening',
                'biayaStudi'
            ])
            ->where([
                'prodi_id' => $request->prodi_id,
                'kampus_id' => $request->kampus_id,
                'status_mahasiswa_id' => $request->status_mhs_id
            ])
            ->when(
                $request->filled('tahun_id'),
                fn($query) => $query->where('tahun_id', $request->tahun_id)
            )
            ->when(
                $request->filled('mahasiswa_id'),
                fn($query) => $query->where('id', $request->mahasiswa_id)
            )
            ->when(
                $request->filled('biaya_id'),
                fn($query) => $query->where('jenis_pembiayaan_id', $request->biaya_id)
            )
            ->orderBy('id')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('prodi/beasiswa/index', [
            'biaya_studi_id' => $biayaStudi,
            'mahasiswa' => $data,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'mahasiswa_id' => 'required',
            'biodata_id' => 'required',
            'bank' => 'required|string|max:36',
            'nama_rekening' => 'required|string|max:100',
            'nomor_rekening' => 'required|string|max:36',
            'nomor_kip' => 'required|string|max:36',
            'nomor_ukt' => 'nullable|string|max:36',
            'nomor_disdik' => 'nullable|string|max:36',
            'jenis_pembiayaan_id' => 'nullable|integer',
        ]);

        $biodata = Biodata::findOrFail($request->biodata_id);
        $mahasiswa = Mahasiswa::findOrFail($request->mahasiswa_id);

        $biodataRekening = [
            'biodata_id' => $request->biodata_id,
            'bank' => $request->bank,
            'nama_rekening' => $request->nama_rekening,
            'nomor_rekening' => $request->nomor_rekening,
            'nomor_kip' => $request->nomor_kip,
            'nomor_ukt' => $request->nomor_ukt,
            'nomor_disdik' => $request->nomor_disdik,
            'created_by' => Auth::id(),
        ];

        $mahasiswa->update([
            'jenis_pembiayaan_id' => $request->jenis_pembiayaan_id,
        ]);

        $biodata->update([
            'nik' => $request->nik,
            'nokk' => $request->nokk
        ]);

        BiodataRekening::updateOrCreate(
            [
                'biodata_id' => $request->biodata_id,
            ],
            $biodataRekening
        );
    }

    public function excel()
    {
        $fileName = 'beasiswa-' . date('Ymd_His') . '.xlsx';
        return Excel::download(new BeasiswaExport, $fileName);
    }

    public function csv()
    {
        $fileName = 'beasiswa-' . date('Ymd_His') . '.csv';
        return Excel::download(new BeasiswaExport, $fileName, ExcelExcel::CSV);
    }

    public function pdf()
    {
        $beasiswa = Mahasiswa::with([
            'biodata',
            'prodi',
            'program',
            'status_mahasiswa',
            'biodataRekening',
            'biayaStudi'
        ])->get();


        $html = view('pages.exports.prodi.beasiswa', compact('beasiswa'))->render();
        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);
        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $beasiswa = Mahasiswa::with([
            'biodata',
            'prodi',
            'program',
            'status_mahasiswa',
            'biodataRekening',
            'biayaStudi'
        ])->get();

        return view('pages.exports.prodi.beasiswa', compact('beasiswa'));
    }

    public function copy()
    {
        $beasiswa = Mahasiswa::with([
            'biodata',
            'prodi',
            'program',
            'status_mahasiswa',
            'biodataRekening',
            'biayaStudi'
        ])->get();

        return response()->json($beasiswa);
    }
}

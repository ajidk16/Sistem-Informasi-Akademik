<?php

namespace App\Http\Controllers\Prodi\CetakKartu;

use App\Exports\Prodi\CetakKartuExport;
use App\Http\Controllers\Controller;
use App\Models\MasterData\Referensi\M_Card;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Excel as ExcelExcel;
use Maatwebsite\Excel\Facades\Excel;
use Mpdf\Mpdf;

class CetakUtsController extends Controller
{
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);


        $card = M_Card::with('mahasiswa.prodi', 'mahasiswa.user')
            ->whereHas('mahasiswa', function ($query) use ($request) {
                $query->where([
                    'fakultas_id' => $request->fakultas_id,
                    'tahun_id' => $request->tahun_id,
                    'kampus_id' => $request->kampus_id,
                    'prodi_id' => $request->prodi_id
                ]);
            })
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('prodi/cetak-kartu/uts/index', [
            'cards' => $card,
            'currentPage' => $currentPage,
            'perPage' => $perPage
        ]);
    }

    public function excel()
    {
        $fileName = 'cetak-kartu-uts-' . date('Ymd_His') . '.xlsx';
        return Excel::download(new CetakKartuExport, $fileName);
    }

    public function csv()
    {
        $fileName = 'cetak-kartu-uts-' . date('Ymd_His') . '.csv';
        return Excel::download(new CetakKartuExport, $fileName, ExcelExcel::CSV);
    }

    public function pdf()
    {
        $cetakKartu = M_Card::with([
            'mahasiswa.prodi',
            'mahasiswa.user',
            'mahasiswa.biodata'
        ])->get();


        $html = view('pages.exports.prodi.cetak-kartu', compact('cetakKartu'))->render();
        $mpdf = new Mpdf(['format' => 'A4', 'orientation' => 'P']);
        $mpdf->WriteHTML($html);
        return response($mpdf->Output('files.pdf', 'S'))
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="files.pdf"');
    }

    public function print()
    {
        $cetakKartu = M_Card::with([
            'mahasiswa.prodi',
            'mahasiswa.user',
            'mahasiswa.biodata'
        ])->get();

        return view('pages.exports.prodi.cetak-kartu', compact('cetakKartu'));
    }

    public function copy()
    {
        $cetakKartu = M_Card::with([
            'mahasiswa.prodi',
            'mahasiswa.user',
            'mahasiswa.biodata'
        ])->get();

        return response()->json($cetakKartu);
    }
}

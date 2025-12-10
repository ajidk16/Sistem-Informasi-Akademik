<?php

namespace App\Http\Controllers\Pmb;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\BiodataMenetap;
use App\Models\MasterData\Mahasiswa\BiodataOrangTua;
use App\Models\MasterData\Mahasiswa\BiodataPekerjaan;
use App\Models\MasterData\Mahasiswa\BiodataSekolah;
use App\Models\Pmb\Biodata;
use App\Models\Pmb\FormulirPmb;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class FormulirPmbController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:pmb.formulir-pmb.index', only: ['index']),
            new Middleware('permission:pmb.formulir-pmb.create', only: ['create', 'store']),
            new Middleware('permission:pmb.formulir-pmb.update', only: ['edit', 'update']),
            new Middleware('permission:pmb.formulir-pmb.delete', only: ['destroy']),
        ];
    }

    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = FormulirPmb::query()
            ->with(['biodata', 'pembayaranFormulir', 'sekolah'])
            ->search();

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);

        // return $data;
        return inertia('pmb/formulir-pmb/index', [
            'FormulirPmb' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function dataPendaftar($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);
        if (!$fomulirPmb) {
            return redirect()->back()->with('error', 'Formulir PMB not found.');
        }

        return inertia('pmb/formulir-pmb/edit/data-pendaftar/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
        ]);
    }

    public function peminatanProdi($id)
    {
        $fomulirPmb = FormulirPmb::with([
            'kelompok',
            'program',
            'prodi',
            'kampus',
        ])->find($id);
        if (!$fomulirPmb) {
            return redirect()->back()->with('error', 'Formulir PMB not found.');
        }

        return inertia('pmb/formulir-pmb/edit/peminatan-prodi/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
        ]);
    }

    public function dataPendidikan($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);

        $data = BiodataSekolah::query()
            ->with([
                'sekolah',
                'jurusan_sekolah',
            ])
            ->where('biodata_id', $id)
            ->select('biodata_id', 'sekolah_id', 'jurusan_sekolah_id', 'alamat_sekolah', 'tahun_lulus', 'nisn', 'no_ijazah', 'nilai_un', 'nilai_rapor')
            ->first();

        return inertia('pmb/formulir-pmb/edit/data-pendidikan/index', [
            'id' => $id,
            'dataPendidikan' => $data,
            'formulir_pmb' => $fomulirPmb,
        ]);
    }

    public function dataKependudukan($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);
        $data = Biodata::query()->where('id', $id)->first();

        if (!$fomulirPmb) {
            return redirect()->back()->with('error', 'Formulir PMB not found.');
        }

        return inertia('pmb/formulir-pmb/edit/data-kependudukan/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
            'dataKependudukan' => $data,
        ]);
    }

    public function dataMenetap($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);

        $data = BiodataMenetap::query()
            ->where('biodata_id', $id)
            ->first();

        return inertia('pmb/formulir-pmb/edit/data-menetap/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
            'dataMenetap' => $data,
        ]);
    }

    public function dataKontak($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);
        if (!$fomulirPmb) {
            return redirect()->back()->with('error', 'Formulir PMB not found.');
        }

        return inertia('pmb/formulir-pmb/edit/data-kontak/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
        ]);
    }

    public function dataOrangTua($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);
        
        $data = BiodataOrangTua::query()
            ->where('biodata_id', $id)
            ->first();

        return inertia('pmb/formulir-pmb/edit/data-orang-tua/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
            'dataOrangTua' => $data,
        ]);
    }

    public function dataPekerjaan($id)
    {
        $fomulirPmb = FormulirPmb::with(['biodata', 'pembayaranFormulir', 'sekolah'])->find($id);
        
        $data = BiodataPekerjaan::query()
            ->where('biodata_id', $id)
            ->first();

        return inertia('pmb/formulir-pmb/edit/data-pekerjaan/index', [
            'id' => $id,
            'formulir_pmb' => $fomulirPmb,
            'dataPekerjaan' => $data,
        ]);
    }
}

<?php

namespace App\Http\Controllers\KaBAA;

use App\Http\Controllers\Controller;
use App\Http\Requests\KaBAA\TahunAkademikRequest;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class TahunAkademikController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kabaa.tahun-akademik.index', only: ['index']),
            new Middleware('permission:kabaa.tahun-akademik.create', only: ['create', 'store']),
            new Middleware('permission:kabaa.tahun-akademik.update', only: ['edit', 'update']),
            new Middleware('permission:kabaa.tahun-akademik.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $tahunAkademik = TahunAkademik::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('kabaa/tahun-akademik/index', [
            'tahunAkademik' => $tahunAkademik,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function create()
    {
        $prodis = Prodi::active()->get();
        $programs = Program::active()->get();

        return inertia('kabaa/tahun-akademik/create', [
            'prodis' => $prodis,
            'programs' => $programs,
        ]);
    }

    public function store(TahunAkademikRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;

        // Map date range fields from {from, to} object to *_mulai and *_selesai
        $dateRanges = [
            'waktu_krs', 'krs_online', 'waktu_ubah_krs', 'waktu_kuliah', 'waktu_bayar', 'waktu_uts', 'waktu_uas',
        ];
        foreach ($dateRanges as $field) {
            if (
                isset($data[$field]['from']) && ! empty($data[$field]['from']) &&
                isset($data[$field]['to']) && ! empty($data[$field]['to'])
            ) {
                $data[$field.'_mulai'] = $data[$field]['from'];
                $data[$field.'_selesai'] = $data[$field]['to'];
            } else {
                $data[$field.'_mulai'] = null;
                $data[$field.'_selesai'] = null;
            }
            unset($data[$field]);
        }
        TahunAkademik::create($data);

        return to_route('kabaa.tahun-akademik.index');
    }

    public function edit($id)
    {
        $tahunAkademik = TahunAkademik::findOrFail($id);
        $prodis = Prodi::active()->get();
        $programs = Program::active()->get();

        return inertia('kabaa/tahun-akademik/edit', [
            'tahunAkademik' => $tahunAkademik,
            'prodis' => $prodis,
            'programs' => $programs,
        ]);
    }

    public function update(TahunAkademikRequest $request, $id)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $dateRanges = [
            'waktu_krs', 'krs_online', 'waktu_ubah_krs', 'waktu_kuliah', 'waktu_bayar', 'waktu_uts', 'waktu_uas',
        ];
        foreach ($dateRanges as $field) {
            if (
                isset($data[$field]['from']) && ! empty($data[$field]['from']) &&
                isset($data[$field]['to']) && ! empty($data[$field]['to'])
            ) {
                $data[$field.'_mulai'] = $data[$field]['from'];
                $data[$field.'_selesai'] = $data[$field]['to'];
            } else {
                $data[$field.'_mulai'] = null;
                $data[$field.'_selesai'] = null;
            }
            unset($data[$field]);
        }
        $tahunAkademik = TahunAkademik::findOrFail($id);
        $tahunAkademik->update($data);

        return to_route('kabaa.tahun-akademik.index');
    }

    public function show($id)
    {
        $tahunAkademik = TahunAkademik::findOrFail($id);

        //        return inertia('kabaa/tahun-akademik/print', [
        //            'tahunAkademik' => $tahunAkademik,
        //
        //        ]);
        //         Return view khusus untuk print kalender akademik
        return view('kabaa.tahun-akademik.print', [
            'tahunAkademik' => $tahunAkademik,
        ]);
    }
}

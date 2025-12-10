<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\JadwalRemedialRequest;
use App\Models\Prodi\JadwalRemedial;
use App\Models\User;
use App\Models\MasterData\Matakuliah\Matakuliah;
use Illuminate\Http\Request;
use App\Models\Prodi\JadwalRemedialDetail;
use Illuminate\Support\Facades\DB;
use App\Models\MasterData\Fakultas;

class RemedialController extends Controller
{
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $tahunAkademik = getTahunAkademik();
        $programId = getProgram();
        $kampusId = getKampus();
        $prodiId = getProdi();
        $kurikulumId = getKurikulum();
        $hari = getHari();
        $remedials = JadwalRemedial::with('details','dosen')
            ->where('tahun_akademik_id', $request->tahun_akademik_id)
            ->where('program_id', $request->program_id)
            ->where('kampus_id', $request->kampus_id)
            ->where('prodi_id', $request->prodi_id)
            ->when($request->kurikulum_id, function ($query) use ($request) {
                $query->where('kurikulum_id', $request->kurikulum_id);
            })
            ->when($request->hari_id, function ($query) use ($request) {
                $query->where('hari_id', $request->hari_id);
            })
            ->paginate($perPage, ['*'], 'page', $currentPage);
        return inertia('prodi/remedial/index', [
            'tahun_akademik' => $tahunAkademik,
            'program_id' => $programId,
            'kampus_id' => $kampusId,
            'prodi_id' => $prodiId,
            'kurikulum_id' => $kurikulumId,
            'hari_id' => $hari,
            'remedials' => $remedials,
        ]);
    }

    public function create()
    {
        $tahunId = getTahunAkademik();
        $programId = getProgram();
        $kampusId = getKampus();
        $prodiId = getProdi();
        $kurikulumId = getKurikulum();
        $hari = getHari();
        $kelas = getKelas();
        $dosen = getDosen();
        $matakuliah = getMatakuliah();
        $ruang = getRuang();
        
        return inertia('prodi/remedial/create', [
            'tahun_akademik' => $tahunId,
            'program' => $programId,
            'kampus' => $kampusId,
            'prodi' => $prodiId,
            'kurikulum' => $kurikulumId,
            'hari' => $hari,
            'kelas' => $kelas,
            'dosen' => $dosen,
            'matakuliah' => $matakuliah,
            'ruang' => $ruang,
        ]);
    }

    public function store(JadwalRemedialRequest $request)
    {
        $fakultas = Fakultas::first();
        $matakuliah = Matakuliah::with('masterMk')->find($request->mk_id);
        $validated = $request->validated();
        $validated['created_by'] = auth()->user()->id;
        $validated['fakultas_id'] = $fakultas->id;
         $validated['mk_kode'] = $matakuliah->masterMk->kode;
        $validated['nama'] = $matakuliah->masterMk->nama;
        DB::beginTransaction();
        $dataJadwal = collect($validated)->except('items')->toArray();
        $jadwal = JadwalRemedial::create($dataJadwal);
        foreach ($validated['items'] as $item) {
            $item['jadwal_remedial_id'] = $jadwal->id;
            JadwalRemedialDetail::create($item);
        }
        DB::commit();
        return back();
    }

    public function edit($id)
    {
        $remedial = JadwalRemedial::with('details')->find($id);
       $tahunId = getTahunAkademik();
        $programId = getProgram();
        $kampusId = getKampus();
        $prodiId = getProdi();
        $kurikulumId = getKurikulum();
        $hari = getHari();
        $kelas = getKelas();
        $dosen = getDosen();
        $matakuliah = getMatakuliah();
        $ruang = getRuang();

        return inertia('prodi/remedial/edit', [
            'remedial' => $remedial,
            'tahun_akademik' => $tahunId,
            'program' => $programId,
            'kampus' => $kampusId,
            'prodi' => $prodiId,
            'kurikulum' => $kurikulumId,
            'hari' => $hari,
            'kelas' => $kelas,
            'dosen' => $dosen,
            'matakuliah' => $matakuliah,
            'ruang' => $ruang,
        ]);
    }

    public function update(JadwalRemedialRequest $request, $id)
    {
        $remedial = JadwalRemedial::find($id);
        $matakuliah = Matakuliah::with('masterMk')->find($request->mk_id);

        $validated = $request->validated();
        $validated['updated_by'] = auth()->user()->id;
        $validated['mk_kode'] = $matakuliah->masterMk->kode;
        $validated['nama'] = $matakuliah->masterMk->nama;
        DB::beginTransaction();
        $dataJadwal = collect($validated)->except('items')->toArray();
        $remedial->update($dataJadwal);
        $remedial->details()->delete();
        foreach ($validated['items'] as $item) {
            $item['jadwal_remedial_id'] = $remedial->id;
            JadwalRemedialDetail::create($item);
        }  
        DB::commit();
        return back();
    }

    public function kehadiran($remedialId, $id)
    {
        $remedial = JadwalRemedial::with('details')->find($remedialId);
        // $krs = Krs::where('sedang_remedial',1)->where()
        $detail = JadwalRemedialDetail::find($id);
        return inertia('prodi/remedial/kehadiran', [
            'remedial' => $remedial,
            'detail' => $detail,
        ]);
    }

    public function nilai($id)
    {
        $remedial = JadwalRemedial::with('details','prodi','tahunAkademik','kelas','dosen','hari')->find($id);
        return inertia('prodi/remedial/nilai', [
            'remedial' => $remedial,
        ]);
    }

    public function storeNilai(Request $request, $id)
    {
        $remedial = JadwalRemedial::find($id);
        
        $remedial->update([
            'presensi' => $request->presensi,
            'ujian' => $request->ujian,
        ]);
        return back();
    }

    public function destroy(JadwalRemedial $remedial)
    {
        $remedial->delete();

        return back()->with('success', 'Jadwal remedial berhasil dihapus.');
    }
}

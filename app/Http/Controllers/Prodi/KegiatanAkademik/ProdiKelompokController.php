<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\KegiatanAkademik\ProdiKelompokRequest;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\Prodi\KegiatanAkademik\Presensi;
use App\Models\Prodi\KegiatanAkademik\ProdiKelompok;
use App\Repositories\Prodi\KegiatanAkademik\PresensiRepository;
use App\Repositories\Prodi\KegiatanAkademik\ProdiKelompokRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ProdiKelompokController extends Controller implements HasMiddleware
{
    protected $prodiKelompokRepository;

    protected $PresensiRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.kelompok.index', only: ['index']),
            // new Middleware('permission:prodi.kegiatan-akademik.kelompok.show', only: ['show']),
            new Middleware('permission:prodi.kegiatan-akademik.kelompok.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.kelompok.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.kegiatan-akademik.kelompok.destroy', only: ['destroy']),
        ];
    }

    public function __construct(ProdiKelompokRepository $prodiKelompokRepository, PresensiRepository $PresensiRepository)
    {
        $this->prodiKelompokRepository = $prodiKelompokRepository;
        $this->PresensiRepository = $PresensiRepository;
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $kelompokId = $request->input('kelompok_id', null);

        $presensi = $this->PresensiRepository->getPresensi($currentPage, $perPage, $kelompokId);
        $perserta_id = $presensi->pluck('peserta_id')->toArray();

        $tahun_id = getTahunAkademik();
        $kegiatanId = getKegiatanAkademik();
        $kampus_id = getKampus();
        $prodi = Prodi::select('id', 'kode_prodi', 'nama_prodi')->get();


        $mahasiswa = Mahasiswa::where('prodi_id', $request->prodi_id)
            ->where('kampus_id', $request->kampus_id)
            ->whereNotIn('nim', $perserta_id)
            ->with(['biodata', 'prodi', 'program'])
            ->when($request->jenis_kelamin, function ($query) use ($request) {
                $query->whereRelation('biodata', 'jenis_kelamin', $request->jenis_kelamin);
            })
            ->paginate(100);

        return inertia('prodi/kegiatan-akademik/kelompok/index', [
            'presensi' => $presensi,
            'current_page' => $currentPage,
            'per_page' => $perPage,
            'tahun_id' => $tahun_id,
            'kegiatan_id' => $kegiatanId,
            'kampus_id' => $kampus_id,
            'mahasiswa' => $mahasiswa,
            'prodi' => $prodi,
        ]);
    }

    public function listKelompok(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $kelompok = ProdiKelompok::with(['kegiatan', 'kampus', 'tahun'])
            ->where('nama', 'like', "%{$request->search}%")
            ->paginate($perPage, ['*'], 'page', $currentPage);

        return inertia('prodi/kegiatan-akademik/kelompok/list', [
            'kelompok' => $kelompok,
        ]);
    }

    public function store(ProdiKelompokRequest $request)
    {
        $data = $request->validated();
        $this->prodiKelompokRepository->createProdiKelompok($data);

        return to_route('prodi.kegiatan-akademik.kelompok.list');
    }

    public function update(ProdiKelompokRequest $request, $id)
    {
        $validatedData = $request->validated();

        DB::beginTransaction();
        try {
            $this->prodiKelompokRepository->updateProdiKelompok($id, $validatedData);
            DB::commit();

            return back();
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors(['error' => 'Failed to update data']);
        }
    }

    public function filter(Request $request)
    {

        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // $filters = $request->only(['kampus_id', 'kelompok_id']);
        $kegiatanId = $request->kegiatan_id;
        $kampusId = $request->kampus_id;
        $tahunId = $request->tahun_id;
        $data = $this->prodiKelompokRepository->getProdiKelompok($currentPage, $perPage, $kegiatanId,$kampusId,$tahunId);

        return $data->toArray();
    }

    public function dialokasiPresensi(Request $request)
    {
        $request->validate([
            'data' => ['required', 'array', 'min:1'],
            'kelompok_id' => ['required', 'integer', 'exists:m_prodi_kegiatan_kelompok,id'],
        ]);

        $selected = $request->data;
        $kelompok_id = $request->kelompok_id;

        $updatedMahasiswa = Mahasiswa::whereIn('id', $selected)->with(['biodata', 'prodi', 'program'])->get();

        $updatedMahasiswa->each(function ($mhs) use ($kelompok_id) {
            return Presensi::updateOrCreate([
                'kegiatan_kelompok_id' => $kelompok_id,
                'peserta_id' => $mhs->nim,
            ], [
                'kegiatan_kelompok_id' => $kelompok_id,
                'peserta_id' => $mhs->nim,
                'nama' => $mhs->biodata->nama,
                'sebagai' => 'peserta',
                'hadir' => false,
                'whatsapp' => $mhs->biodata->whatsapp,
            ]);
        });

        return response()->json(['message' => 'Students deallocated successfully']);
    }

    public function dialokasiMahasiswa(Request $request)
    {
        $request->validate([
            'data' => ['required', 'array', 'min:1'],
            'kelompok_id' => ['required', 'integer', 'exists:m_prodi_kegiatan_kelompok,id'],
        ]);

        $selected = $request->data;
        $kelompok_id = $request->kelompok_id;
        $presensi = Presensi::where('kegiatan_kelompok_id', $kelompok_id)
            ->whereIn('id', $selected)
            ->where('hadir', false);

        if ($presensi->count() == 0) {
            throw ValidationException::withMessages([
                'message' => 'Data yg belum hadir tidak ada',
            ]);
        } else {

            $presensi->delete();
        }

        return response()->json(['message' => 'Students deallocated successfully']);
    }
}

<?php

namespace App\Http\Controllers\MasterData\Biaya;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Biaya\BiayaPotonganMahasiswaDetailRequest;
use App\Http\Requests\MasterData\Biaya\BiayaPotonganMahasiswaRequest;
use App\Models\MasterData\Biaya\BiayaPotonganMahasiswa;
use App\Models\MasterData\Biaya\BiayaPotonganMahasiswaDetail;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Repositories\MasterData\Biaya\BiayaPotonganMahasiswaRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class MahasiswaController extends Controller implements HasMiddleware
    // implements HasMiddleware
{
    protected $repository;

    public function __construct(BiayaPotonganMahasiswaRepository $repository)
    {
        $this->repository = $repository;
    }

    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.biaya.mahasiswa.index', only: ['index']),
            new Middleware('permission:master-data.biaya.mahasiswa.create', only: ['store']),
            new Middleware('permission:master-data.biaya.mahasiswa.update', only: ['update']),
            new Middleware('permission:master-data.biaya.mahasiswa.delete', only: ['destroy']),
            // new Middleware('permission:master-data.biaya-potongan.mahasiswa.edit-nama-master', only: ['edit_nama_master']),
        ];
    }

    public function index(Request $request)
    {

        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $prodiId = $request->input('prodi_id');
        $programId = $request->input('program_id');
        // Set filter ke repository
        $biayaPotonganMahasiswa = $this->repository->index($currentPage, $perPage, $prodiId, $programId);
        $program = Program::select('id', 'kode', 'nama')->get();
        $prodi = Prodi::select('id', 'kode_prodi', 'nama_prodi')->get();

        return inertia('master-data/biaya-potongan/mahasiswa/index', [
            'biayaPotonganMahasiswa' => $biayaPotonganMahasiswa,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'program' => $program,
            'prodi' => $prodi,
        ]);
    }

    public function store(BiayaPotonganMahasiswaRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();

        $biayaPotongan = $this->repository->store($data);

        return back();
    }

    public function update(BiayaPotonganMahasiswaRequest $request, $id)
    {
        $data = $request->validated();
        $data['updated_by'] = Auth::id();

        $biayaPotongan = $this->repository->update($data, $id);

        return back();
    }

    public function show(Request $request, $id)
    {

        $biayaPotonganMahasiswa = BiayaPotonganMahasiswa::findOrFail($id);
        $detailBipot = BiayaPotonganMahasiswaDetail::where('m_biaya_potongan_mahasiswa_id', $id)->paginate(
            $request->input('per_page', 10),
            ['*'],
            'page',
            $request->input('page', 1)
        );

        return inertia('master-data/biaya-potongan/mahasiswa/detail/index', [
            'id' => $id,
            'bipot_m_detail' => $biayaPotonganMahasiswa,
            'detail_bipot' => $detailBipot,
            'nama_master' => $request->input('nama_master', ''),
        ]);
    }

    public function storeDetail(BiayaPotonganMahasiswaDetailRequest $request)
    {
        $data = $request->validated();

        $data['status_awal_id'] = implode('.', $data['status_awal_id']);
        $data['status_mahasiswa_id'] = implode('.', $data['status_mahasiswa_id']);
        $data['status_potongan_id'] = implode('.', $data['status_potongan_id']);
        $data['status_kelompok_id'] = implode('.', $data['status_kelompok_id']);
        $data['grade_nilai_id'] = implode('.', $data['grade_nilai_id']);

        $data['created_by'] = Auth::id();
        BiayaPotonganMahasiswaDetail::create($data);

        return back();
    }

    public function updateDetail(BiayaPotonganMahasiswaDetailRequest $request, $id)
    {
        $data = $request->validated();
        $data['status_awal_id'] = implode('.', $data['status_awal_id']);
        $data['status_mahasiswa_id'] = implode('.', $data['status_mahasiswa_id']);
        $data['status_potongan_id'] = implode('.', $data['status_potongan_id']);
        $data['status_kelompok_id'] = implode('.', $data['status_kelompok_id']);
        $data['grade_nilai_id'] = implode('.', $data['grade_nilai_id']);
        $data['updated_by'] = Auth::id();
        BiayaPotonganMahasiswaDetail::where('id', $id)->update($data);

        return back();
    }
}

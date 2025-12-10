<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\KegiatanAkademik\KegiatanRequest;
use App\Models\Prodi\KegiatanAkademik\Kegiatan;
use App\Repositories\Prodi\KegiatanAkademik\KegiatanRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use PhpParser\Node\Stmt\TryCatch;

class KegiatanController extends Controller implements HasMiddleware
{
    protected $kegiatanRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.kegiatan.index', only: ['index']),
            new Middleware('permission:prodi.kegiatan-akademik.kegiatan.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.kegiatan.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.kegiatan-akademik.kegiatan.delete', only: ['destroy']),
        ];
    }

    public function __construct(KegiatanRepository $kegiatanRepository)
    {
        $this->kegiatanRepository = $kegiatanRepository;
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $tahun_akademik = $request->input('tahun_akademik');

        $data = $this->kegiatanRepository->getKegiatan($currentPage, $perPage, $tahun_akademik);

        return inertia('prodi/kegiatan-akademik/kegiatan/index', [
            'kegiatan' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'tahun_akademik' => $tahun_akademik,
        ]);
    }

    public function store(KegiatanRequest $request)
    {
        $data = $request->validated();

        DB::BeginTransaction();

        try {
            if ($request->hasFile('file')) {
                $file = $request->file('file');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('prodi/kegiatan-akademik/files', $filename, 'public');
                $data['file'] = $path;
            }

            if ($request->hasFile('file_2')) {
                $file = $request->file('file_2');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('prodi/kegiatan-akademik/files', $filename, 'public');
                $data['file_2'] = $path;
            }

            $this->kegiatanRepository->createKegiatan($data);
            DB::commit();

            return back();
        } catch (\Throwable $th) {
            throw new \Exception('Gagal menyimpan kegiatan: ' . $th->getMessage());
        }
    }

    public function update(KegiatanRequest $request, $id)
    {
        $data = $request->validated();

        dd($request->all());
        DB::beginTransaction();
        try {
            $kegiatan = Kegiatan::findOrFail($id);
            $oldFiles = ['file' => $kegiatan->file, 'file_2' => $kegiatan->file_2];

            // dd($kegiatan, $oldFiles);

            if ($request->hasFile('file')) {
                $file = $request->file('file');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('prodi/kegiatan-akademik/files', $filename, 'public');
                $data['file'] = $path;
            }

            if ($request->hasFile('file_2')) {
                $file = $request->file('file_2');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('prodi/kegiatan-akademik/files', $filename, 'public');
                $data['file_2'] = $path;
            }

            $this->kegiatanRepository->updateKegiatan($id, $data);
            
            if ($request->hasFile('file') && $oldFiles['file'] && Storage::disk('public')->exists($oldFiles['file'])) {
                Storage::disk('public')->delete($oldFiles['file']);
            }

            if ($request->hasFile('file_2') && $oldFiles['file_2'] && Storage::disk('public')->exists($oldFiles['file_2'])) {
                Storage::disk('public')->delete($oldFiles['file_2']);
            }

            DB::commit();

            return back();
        } catch (\Throwable $th) {
            DB::rollBack();
            
            // Clean up any uploaded files if database update fails
            if (isset($data['file']) && Storage::disk('public')->exists($data['file'])) {
                Storage::disk('public')->delete($data['file']);
            }
            if (isset($data['file_2']) && Storage::disk('public')->exists($data['file_2'])) {
                Storage::disk('public')->delete($data['file_2']);
            }
            
            throw new \Exception('Gagal memperbarui kegiatan: ' . $th->getMessage());
        }
    }

    public function destroy($id)
    {
        $this->kegiatanRepository->deleteKegiatan($id);

        return back();
    }

    public function filter(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $filters = $request->only(['tahun_akademik_id']);
        $data = $this->kegiatanRepository->getKegiatan($currentPage, $perPage, $filters);

        return $data->toArray();
    }
}

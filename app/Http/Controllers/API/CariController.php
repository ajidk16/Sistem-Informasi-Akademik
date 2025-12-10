<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\Agama;
use App\Models\MasterData\Referensi\BiayaStudi;
use App\Models\MasterData\Referensi\JalurMasuk;
use App\Models\MasterData\Referensi\JenisBiaya;
use App\Models\MasterData\Referensi\JurusanSekolah;
use App\Models\MasterData\Referensi\Kabupaten;
use App\Models\MasterData\Referensi\Kecamatan;
use App\Models\MasterData\Referensi\Kelurahan;
use App\Models\MasterData\Referensi\Negara;
use App\Models\MasterData\Referensi\Pekerjaan;
use App\Models\MasterData\Referensi\PendidikanTerakhir;
use App\Models\MasterData\Referensi\Penghasilan;
use App\Models\MasterData\Referensi\Provinsi;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use App\Models\MasterData\Referensi\StatusSipil;
use App\Models\MasterData\Referensi\TempatTinggal;
use App\Models\MasterData\Referensi\Transportasi;
use App\Models\MasterData\Referensi\UkuranBaju;
use App\Models\Pmb\Sekolah;
use App\Models\Prodi\KegiatanAkademik\Kegiatan;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class CariController extends Controller
{
    /**
     * Reusable lookup helper:
     * - $base: Builder dasar (sudah disiapkan select/join/where spesifik)
     * - $searchable: array kolom untuk LIKE %q%
     * - $orderBy: kolom order (string|array)
     * - $label: fn($row): string untuk label
     * - $cacheKeyPrefix: string unik agar hasil bisa di-cache
     */
    private function lookup(
        Request $request,
        Builder $base,
        array $searchable,
        string|array $orderBy,
        \Closure $label,
        string $cacheKeyPrefix
    ): JsonResponse {
        $q       = trim((string) $request->input('q', ''));
        $page    = max(1, (int) $request->integer('page', 1));
        $perPage = min(max(1, (int) $request->integer('per_page', 50)), 200); // clamp 1..200

        // Terapkan pencarian multi-kolom hanya jika q tidak kosong
        $query = (clone $base)->when($q !== '', function (Builder $qb) use ($q, $searchable) {
            $qb->where(function (Builder $w) use ($q, $searchable) {
                foreach ($searchable as $idx => $col) {
                    $method = $idx === 0 ? 'where' : 'orWhere';
                    $w->{$method}($col, 'like', '%' . $q . '%');
                }
            });
        });

        // Order by fleksibel
        if (is_array($orderBy)) {
            foreach ($orderBy as $col => $dir) {
                $query->orderBy($col, $dir);
            }
        } else {
            $query->orderBy($orderBy);
        }

        // Cache ringan per kombinasi parameter (opsional: 60 detik)
        $cacheKey = sprintf(
            'lookup:%s:q=%s:p=%d:pp=%d:%s',
            $cacheKeyPrefix,
            md5($q),
            $page,
            $perPage,
            is_array($orderBy) ? md5(json_encode($orderBy)) : $orderBy
        );

        [$items, $hasMore, $total] = Cache::remember($cacheKey, 60, function () use ($query, $page, $perPage, $label) {
            $paginator = $query->paginate($perPage, ['*'], 'page', $page);

            $items = $paginator->getCollection()->map(fn($row) => [
                'value' => (string) $row->id,
                'label' => $label($row),
            ])->values();

            $hasMore = $paginator->currentPage() < $paginator->lastPage();
            $total   = $paginator->total();

            return [$items, $hasMore, $total];
        });

        return response()->json([
            'data'         => $items,
            'has_more'     => $hasMore,
            'total'        => $total,
            'current_page' => $page,
        ]);
    }

    public function cariSekolah(Request $request): JsonResponse
    {
        $base = Sekolah::query()
            ->whereNotNull('jenis_sekolah')
            ->where('jenis_sekolah', '!=', '');

        return $this->lookup(
            $request,
            $base,
            searchable: ['nama', 'jenis_sekolah'],
            orderBy: 'nama',
            label: fn($sek) => "{$sek->nama} - {$sek->jenis_sekolah}",
            cacheKeyPrefix: 'sekolah'
        );
    }

    public function statusAwal(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            SetupPmbStatusAwal::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'statusAwal'
        );
    }

    public function biayaStudi(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            BiayaStudi::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'biayaStudi'
        );
    }

    public function jenisBiaya(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            JenisBiaya::query(),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'jenisBiaya'
        );
    }

    public function jalurMasuk(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            JalurMasuk::query(),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'jalurMasuk'
        );
    }

    public function pendidikanTerakhir(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            PendidikanTerakhir::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'pendidikanTerakhir'
        );
    }

    public function program(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Program::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'program'
        );
    }

    public function prodi(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Prodi::query(),
            searchable: ['nama_prodi', 'kode_prodi'],
            orderBy: 'nama_prodi',
            label: fn($row) => "{$row->kode_prodi} - {$row->nama_prodi}",
            cacheKeyPrefix: 'prodi'
        );
    }

    public function kelompok(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kelompok::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'kelompok'
        );
    }

    public function kampus(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kampus::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'kampus'
        );
    }

    public function jurusanSekolah(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            JurusanSekolah::query(),
            searchable: ['nama', 'kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->kode} - {$row->nama}",
            cacheKeyPrefix: 'jurusanSekolah'
        );
    }

    public function transportasi(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Transportasi::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'transportasi'
        );
    }

    public function tempatTinggal(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            TempatTinggal::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'tempatTinggal'
        );
    }

    public function agama(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Agama::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'agama'
        );
    }

    public function negara(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Negara::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'negara'
        );
    }

    public function provinsi(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Provinsi::query(),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'provinsi'
        );
    }

    public function kabupaten(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kabupaten::query()->where('province_id', $request->input('province_id')),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'kabupaten'
        );
    }

    public function kecamatan(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kecamatan::query()->where('regency_id', $request->input('regency_id')),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'kecamatan'
        );
    }

    public function kelurahan(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kelurahan::query()->where('district_id', $request->input('district_id')),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'kelurahan'
        );
    }

    public function ukuranBaju(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            UkuranBaju::query(),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'ukuranBaju'
        );
    }

    public function statusSipil(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            StatusSipil::query(),
            searchable: ['name'],
            orderBy: 'name',
            label: fn($row) => $row->name,
            cacheKeyPrefix: 'statusSipil'
        );
    }

    public function pekerjaan(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Pekerjaan::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'pekerjaan'
        );
    }

    public function penghasilan(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Penghasilan::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'penghasilan'
        );
    }

    public function statusMahasiswa(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            StatusMahasiswa::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'statusMahasiswa'
        );
    }

    public function fakultas(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Fakultas::query(),
            searchable: ['nama_fakultas'],
            orderBy: 'nama_fakultas',
            label: fn($row) => $row->nama_fakultas,
            cacheKeyPrefix: 'fakultas'
        );
    }

    public function mahasiswa(Request $request): JsonResponse
    {
        $base = Mahasiswa::with(['biodata'])
            ->whereHas('biodata', function (Builder $q) {
                $q->whereNotNull('nama');
            });

        return $this->lookup(
            $request,
            $base,
            searchable: ['nim', 'nama'],
            orderBy: ['nama' => 'asc'],
            label: fn($row) => "{$row->nim} - {$row->nama} ({$row->biodata->email})",
            cacheKeyPrefix: 'mahasiswa'
        );
    }

    public function tahunAkademik(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            TahunAkademik::query(),
            searchable: ['tahun'],
            orderBy: ['tahun' => 'desc'],
            label: fn($row) => "{$row->tahun}",
            cacheKeyPrefix: 'tahunAkademik'
        );
    }

    public function matakuliah(Request $request): JsonResponse
    {
        $base = Matakuliah::query()
            ->where('prodi_id', $request->input('prodi_id'));

        return $this->lookup(
            $request,
            $base,
            searchable: ['nama', 'mk_kode'],
            orderBy: 'nama',
            label: fn($row) => "{$row->mk_kode} - {$row->nama}",
            cacheKeyPrefix: 'matakuliah'
        );
    }

    public function filterTahun(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            TahunAkademik::query()
                ->where('tahun', 'like', '%' . $request->input('tahun', '')),
            searchable: ['tahun'],
            orderBy: ['tahun' => 'desc'],
            label: fn($row) => "{$row->tahun}",
            cacheKeyPrefix: 'tahunAkademik'
        );
    }

    public function kegiatan(Request $request): JsonResponse
    {
        return $this->lookup(
            $request,
            Kegiatan::query(),
            searchable: ['nama'],
            orderBy: 'nama',
            label: fn($row) => $row->nama,
            cacheKeyPrefix: 'kegiatan'
        );
    }
}

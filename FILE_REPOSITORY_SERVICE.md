# Studi Kasus & Best Practice Penggunaan Repository + Service Layer di SIAKAD

## 1. Studi Kasus Spesifik: "Validasi Pengambilan Mata Kuliah"

### Permasalahan
Setiap mahasiswa hanya boleh mengambil mata kuliah jika:
- Sudah lulus prasyaratnya
- Jadwal tidak bentrok
- Belum melebihi batas SKS maksimum
- Tidak mengambil mata kuliah yang sudah pernah lulus

---

### a. **Repository**
Repository hanya bertugas mengakses data.

```php name=app/Repositories/MahasiswaRepository.php
<?php

namespace App\Repositories;

use App\Models\Mahasiswa;

class MahasiswaRepository
{
    public function find($id)
    {
        return Mahasiswa::find($id);
    }

    public function getMatakuliahDiambil($mahasiswaId, $semesterId)
    {
        return Mahasiswa::find($mahasiswaId)
            ->matakuliahs()
            ->wherePivot('semester_id', $semesterId)
            ->get();
    }

    public function getTotalSKSDiambil($mahasiswaId, $semesterId)
    {
        return Mahasiswa::find($mahasiswaId)
            ->matakuliahs()
            ->wherePivot('semester_id', $semesterId)
            ->sum('sks');
    }

    public function sudahLulusMatakuliah($mahasiswaId, $matakuliahId)
    {
        return Mahasiswa::find($mahasiswaId)
            ->matakuliahs()
            ->where('matakuliah_id', $matakuliahId)
            ->wherePivot('status', 'lulus')
            ->exists();
    }
}
```

```php name=app/Repositories/MatakuliahRepository.php
<?php

namespace App\Repositories;

use App\Models\Matakuliah;

class MatakuliahRepository
{
    public function find($id)
    {
        return Matakuliah::find($id);
    }
}
```

---

### b. **Service Layer**
Service mengurus logika bisnis.

```php name=app/Services/KRSService.php
<?php

namespace App\Services;

use App\Repositories\MahasiswaRepository;
use App\Repositories\MatakuliahRepository;
use Exception;

class KRSService
{
    protected $mahasiswaRepo;
    protected $matakuliahRepo;

    public function __construct(MahasiswaRepository $mahasiswaRepo, MatakuliahRepository $matakuliahRepo)
    {
        $this->mahasiswaRepo = $mahasiswaRepo;
        $this->matakuliahRepo = $matakuliahRepo;
    }

    public function validasiPengambilanMatakuliah($mahasiswaId, $matakuliahId, $semesterId)
    {
        $mahasiswa = $this->mahasiswaRepo->find($mahasiswaId);
        $matakuliah = $this->matakuliahRepo->find($matakuliahId);

        // Cek prasyarat
        foreach ($matakuliah->prasyarat as $prasyarat) {
            if (!$this->mahasiswaRepo->sudahLulusMatakuliah($mahasiswaId, $prasyarat->id)) {
                throw new Exception("Belum lulus prasyarat {$prasyarat->nama}");
            }
        }

        // Cek jadwal bentrok
        if ($this->cekJadwalBentrok($mahasiswaId, $matakuliah, $semesterId)) {
            throw new Exception("Jadwal bentrok!");
        }

        // Cek SKS maksimum
        $sksDiambil = $this->mahasiswaRepo->getTotalSKSDiambil($mahasiswaId, $semesterId);
        if (($sksDiambil + $matakuliah->sks) > $mahasiswa->maks_sks) {
            throw new Exception("Melebihi batas SKS maksimum!");
        }

        // Cek sudah lulus
        if ($this->mahasiswaRepo->sudahLulusMatakuliah($mahasiswaId, $matakuliahId)) {
            throw new Exception("Mata kuliah sudah pernah lulus!");
        }

        return true;
    }

    // Contoh fungsi cek jadwal bentrok
    public function cekJadwalBentrok($mahasiswaId, $matakuliah, $semesterId)
    {
        $matakuliahs = $this->mahasiswaRepo->getMatakuliahDiambil($mahasiswaId, $semesterId);
        foreach ($matakuliahs as $mk) {
            if ($mk->jadwal->hari == $matakuliah->jadwal->hari &&
                $mk->jadwal->jam_mulai < $matakuliah->jadwal->jam_selesai &&
                $mk->jadwal->jam_selesai > $matakuliah->jadwal->jam_mulai) {
                return true;
            }
        }
        return false;
    }
}
```

---

### c. **Controller**
Controller hanya menerima request dan response.

```php name=app/Http/Controllers/KRSController.php
<?php

namespace App\Http\Controllers;

use App\Services\KRSService;
use Illuminate\Http\Request;

class KRSController extends Controller
{
    protected $krsService;

    public function __construct(KRSService $krsService)
    {
        $this->krsService = $krsService;
    }

    public function ambilMatakuliah(Request $request)
    {
        try {
            $this->krsService->validasiPengambilanMatakuliah(
                $request->mahasiswa_id,
                $request->matakuliah_id,
                $request->semester_id
            );
            // Proses tambah KRS ke database di sini
            return redirect()->back()->with('success', 'Berhasil mengambil mata kuliah!');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors($e->getMessage());
        }
    }
}
```

---

## 2. Best Practice

- **Pisahkan logika bisnis ke Service Layer:**  
  Jangan menaruh validasi rumit di Controller/Repository.

- **Repository fokus pada akses data:**  
  Tidak berisi logika bisnis.

- **Gunakan Custom Exception untuk validasi:**  
  Memudahkan penanganan error dan feedback ke user.

- **Unit Test pada Service Layer:**  
  Mudah di-mock dan di-test, menghindari bug validasi.

- **Pastikan transaksional untuk proses penting:**  
  Misal, proses ambil mata kuliah harus atomic (gunakan database transaction).

---

## 3. Tantangan Sulit di SIAKAD

- **Validasi KRS Multi Level dan Real-time:**  
  Banyak rule yang harus dicek secara bersamaan, harus efisien dan konsisten.

- **Integrasi dengan Sistem lain (keuangan, absensi, penjadwalan):**  
  Data harus sinkron dan konsisten antar modul.

- **Pengelolaan jadwal bentrok dan ruang:**  
  Algoritma penjadwalan yang optimal dan real-time.

- **Audit trail dan histori:**  
  Semua perubahan data penting harus tercatat, misal perubahan status mahasiswa.

- **Scalability & Concurrency:**  
  Harus siap melayani ribuan user secara bersamaan tanpa deadlock.

---

## 4. Diagram Proses Validasi KRS

```mermaid
sequenceDiagram
    participant Controller
    participant KRSService
    participant MahasiswaRepository
    participant MatakuliahRepository
    participant DB

    Controller->>KRSService: validasiPengambilanMatakuliah()
    KRSService->>MahasiswaRepository: find(mahasiswaId)
    KRSService->>MatakuliahRepository: find(matakuliahId)
    KRSService->>MahasiswaRepository: getMatakuliahDiambil(mahasiswaId, semesterId)
    KRSService->>DB: cek jadwal, cek prasyarat, cek sks
    KRSService-->>Controller: Validasi OK/Error
```

---


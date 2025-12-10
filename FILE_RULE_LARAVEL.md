# Rules & Best Practice Struktur Laravel Project

Tujuan: Membuat aplikasi Laravel yang rapi, mudah dipahami, scalable, dan maintainable.

---

## 1. **Struktur Folder**

```
app/
├── Models/
│   └── MasterData/
│        └── Mahasiswa.php
│        └── Dosen.php
│   └── Akademik/
│        └── KRS.php
├── Http/
│   └── Controllers/
│        └── MasterData/
│             └── MahasiswaController.php
│        └── Akademik/
│             └── KRSController.php
│   └── Requests/
│        └── MasterData/
│             └── MahasiswaRequest.php
│        └── Akademik/
│             └── KRSRequest.php
├── Repositories/
│   └── MasterData/
│        └── MahasiswaRepository.php
├── Services/
│   └── MasterData/
│        └── MahasiswaService.php
resources/
├── js/
│   └── pages/
│        └── master-data/
│             └── golongan/
│                   └── index.tsx
│        └── kabaa/
│             └── tahun-akademik/
│                   └── index.tsx
│                   └── create.tsx
│                   └── edit.tsx
│   └── locales/
│        └── en/
│             └── transalation.json
│        └── id/
│             └── transalation.json

```

---

## 2. **Rule Pembuatan Model, Request, Controller, View, Repository, Service**

### a. **Model**
- Simpan model sesuai domain di folder `app/Models/{Domain}`.
- Nama file dan class menggunakan PascalCase.

```php name=app/Models/MasterData/Mahasiswa.php
namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Mahasiswa extends Model
{
    // ...
}
```

### b. **Validasi Request**
- Buat custom request di folder `app/Http/Requests/{Domain}`.
- Validasi field sesuai kebutuhan bisnis.

```php name=app/Http/Requests/MasterData/MahasiswaRequest.php
namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class MahasiswaRequest extends FormRequest
{
    public function rules()
    {
        return [
            'nama' => 'required|string|max:255',
            'nim' => 'required|unique:mahasiswa,nim',
            // ...
        ];
    }
}
```

### c. **Controller**
- Simpan controller sesuai domain di folder `app/Http/Controllers/{Domain}`.
- Controller hanya berisi logika request/response, validasi, dan pemanggilan service.

```php name=app/Http/Controllers/MasterData/MahasiswaController.php
namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\MahasiswaRequest;
use App\Services\MasterData\MahasiswaService;

class MahasiswaController extends Controller
{
    protected $service;

    public function __construct(MahasiswaService $service)
    {
        $this->service = $service;
    }

    public function store(MahasiswaRequest $request)
    {
        $this->service->create($request->validated());
        return to_route('mahasiswa.index');
    }
}
```

### d. **Repository**
- Simpan repository sesuai domain di folder `app/Repositories/{Domain}`.
- Repository hanya berisi query/akses data.

```php name=app/Repositories/MasterData/MahasiswaRepository.php
namespace App\Repositories\MasterData;

use App\Models\MasterData\Mahasiswa;

class MahasiswaRepository
{
    public function create(array $data)
    {
        return Mahasiswa::create($data);
    }
    // CRUD lain
}
```

### e. **Service**
- Simpan service sesuai domain di folder `app/Services/{Domain}`.
- Service berisi logika bisnis, validasi tambahan, dan pemanggilan repository.

```php name=app/Services/MasterData/MahasiswaService.php
namespace App\Services\MasterData;

use App\Repositories\MasterData\MahasiswaRepository;

class MahasiswaService
{
    protected $repo;

    public function __construct(MahasiswaRepository $repo)
    {
        $this->repo = $repo;
    }

    public function create(array $data)
    {
        // Logika bisnis tambahan, misal generate NIM, dsb
        return $this->repo->create($data);
    }
}
```

### f. **View**
- Simpan view sesuai domain di folder `resources/js/pages/{folder}/{file}`.
- Contoh: `resources/js/pages/master-data/mahasiswa.tsx`

```ts name=resources/js/pages/master-data/mahasiswa.tsx
import { useTranslation } from 'react-i18next';

export default function Index() {
    const { jenisMK, prodis, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    return (
        <div>
            <h1>{t('mahasiswa_list')}</h1>
        </div>
    );
}
```

---

## 3. **Multi Bahasa (Localization)**

- Simpan file bahasa di `resources/js/locales/{locale}/translations.json`
- Contoh: `resources/js/locales/id/translations.json`, `resources/js/locales/en/translations.json`

```php resources/js/locales/en/translations.json
return [
    'success_create' => 'Mahasiswa created successfully.',
    'mahasiswa_list' => 'Student List',
];
```

```php resources/js/locales/id/translations.json
return [
    'success_create' => 'Mahasiswa berhasil ditambahkan.',
    'mahasiswa_list' => 'Daftar Mahasiswa',
];
```


---

## 4. **Repository & Service Pattern**

- Controller hanya panggil Service
- Service hanya panggil Repository dan helper jika perlu
- Repository hanya akses data

**Alur:**
```
Controller -> Service -> Repository -> Model
```

---

## 5. **Best Practice**
- Ikuti struktur domain-driven di setiap folder
- Gunakan dependency injection untuk Service dan Repository di Controller/Service
- Validasi request menggunakan FormRequest
- Gunakan multi bahasa untuk semua pesan dan label
- Dokumentasikan setiap rule dan struktur folder di README

---

## 6. **Contoh Diagram**

```mermaid
flowchart TD
    View --> Controller
    Controller --> Service
    Service --> Repository
    Repository --> Model
    Controller --> Request
    View --> locales[Localization]
```

---

## 7. **Ringkasan Aturan**
- **Model, Request, Controller, Service, Repository, View:** Ikuti folder domain.
- **Validasi:** Pakai FormRequest.
- **Multi Bahasa:** Pakai folder locales.
- **Business Logic:** Di Service.
- **Akses Data:** Di Repository.
- **Jangan campur aduk logika bisnis di Controller/Repository.**
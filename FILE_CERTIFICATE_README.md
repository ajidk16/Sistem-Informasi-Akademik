# Certificate Generator with QR Code Documentation

## Overview
Sistem Certificate Generator yang terintegrasi dengan Laravel dan React untuk aplikasi SIAKAD. Menggunakan package `setasign/fpdi` untuk manipulasi PDF dan `simplesoftwareio/simple-qrcode` untuk QR code generation.

## Features

### 1. Certificate Generator
- **URL**: `/certificate/generator`
- **Description**: Halaman interaktif untuk generate sertifikat dengan QR code
- **Features**:
  - Input data mahasiswa (nama, NIM)
  - Nomor sertifikat (auto-generate atau manual)
  - Judul kegiatan dan peran
  - Pilihan template sertifikat
  - Tahun akademik
  - Preview sertifikat
  - Download PDF sertifikat
  - QR code untuk validasi

### 2. Certificate API Endpoints

#### Generate Certificate
- **URL**: `/certificate/generate`
- **Method**: POST
- **Description**: Generate dan download sertifikat PDF

##### Parameters:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `student_name` | string | Yes | Nama mahasiswa |
| `student_id` | string | Yes | NIM mahasiswa |
| `certificate_number` | string | No | Nomor sertifikat (auto-generate jika kosong) |
| `activity_title` | string | Yes | Judul kegiatan |
| `role` | string | No | Peran mahasiswa |
| `date` | date | Yes | Tanggal sertifikat |
| `template_file` | string | Yes | File template PDF |
| `academic_year` | string | Yes | Tahun akademik |

#### Preview Certificate
- **URL**: `/certificate/preview`
- **Method**: POST
- **Description**: Preview sertifikat PDF di browser

#### Validate Certificate
- **URL**: `/certificate/validate/{certificateNumber}`
- **Method**: GET
- **Description**: Validasi sertifikat berdasarkan nomor (Public endpoint)

### 3. Template Management

#### Available Templates
- `default_template.pdf` - Template default
- `seminar_template.pdf` - Template seminar
- `workshop_template.pdf` - Template workshop
- `competition_template.pdf` - Template kompetisi

#### Create Templates
- **URL**: `/template/create-all`
- **Method**: GET
- **Description**: Membuat semua template sertifikat

- **URL**: `/template/sample`
- **Method**: GET
- **Description**: Download sample template

## Installation

### 1. Install FPDI Package
```bash
composer require setasign/fpdi
```

### 2. Create Required Directories
```bash
mkdir -p storage/app/certificates/templates
mkdir -p storage/app/temp
```

### 3. Generate Templates
Akses `/template/create-all` untuk membuat template default, atau buat template custom:

```bash
curl "http://your-domain.com/template/create-all"
```

## Implementation Examples

### 1. Generate Certificate from Controller
```php
use App\Http\Controllers\CertificateController;

public function generateStudentCertificate($studentId, $activityId)
{
    $certificateController = new CertificateController();
    
    $request = new Request([
        'student_name' => 'Olivia Wahyuningsih',
        'student_id' => '23010130',
        'activity_title' => 'Orientasi Mahasiswa Baru',
        'role' => 'Peserta',
        'date' => '2024-09-28',
        'template_file' => 'default_template.pdf',
        'academic_year' => '2024/2025'
    ]);
    
    return $certificateController->generateCertificate($request);
}
```

### 2. Frontend Integration
```tsx
const generateCertificate = async (data) => {
    const response = await fetch('/certificate/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': csrfToken
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `certificate_${data.student_id}.pdf`;
        link.click();
    }
};
```

### 3. QR Code Validation
QR code di sertifikat berisi URL:
```
https://your-domain.com/certificate/validate/{certificate_number}
```

Response validasi:
```json
{
    "valid": true,
    "certificate_number": "202412340001",
    "message": "Certificate is valid",
    "validation_date": "2024-12-08T13:35:00.000Z"
}
```

## PDF Template Structure

### Template Requirements
- Format: PDF
- Orientation: Landscape (A4)
- Dimensions: 277mm x 190mm
- Placeholders: Text akan di-overlay pada template

### Template Positioning
- **Certificate Number**: Top center (Y: 60)
- **Student Name**: Center, large font (Y: 90)
- **Student ID**: Below name (Y: 105)
- **Activity Description**: Center (Y: 130)
- **Date**: Below activity (Y: 145)
- **QR Code**: Top-right corner (X: 230, Y: 30)
- **Printed By**: Below QR code (Y: 70)

### Creating Custom Templates
```php
use setasign\Fpdi\Fpdi;

$pdf = new Fpdi();
$pdf->AddPage('L');

// Set background, colors, fonts, etc.
$pdf->SetFillColor(240, 248, 255);
$pdf->Rect(0, 0, 277, 190, 'F');

// Add decorative elements
$pdf->SetFont('Arial', 'B', 26);
$pdf->Cell(277, 15, 'SERTIFIKAT', 0, 1, 'C');

// Save template
$pdf->Output('F', 'path/to/template.pdf');
```

## QR Code Features

### QR Code Properties
- **Size**: 35x35mm
- **Position**: Top-right corner
- **Error Correction**: M (Medium)
- **Content**: Validation URL
- **Format**: PNG

### Validation URL Format
```
{app_url}/certificate/validate/{certificate_number}
```

Example:
```
https://siakad.politeknik.ac.id/certificate/validate/202412340001
```

## File Structure
```
storage/
├── app/
│   ├── certificates/
│   │   └── templates/
│   │       ├── default_template.pdf
│   │       ├── seminar_template.pdf
│   │       ├── workshop_template.pdf
│   │       └── competition_template.pdf
│   └── temp/
│       └── qr_*.png (temporary QR files)
```

## Security Considerations

### 1. Template Security
- Templates harus disimpan di `storage/app` (tidak accessible dari web)
- Validasi file template sebelum digunakan
- Batasi ukuran file template

### 2. QR Code Security
- URL validasi menggunakan HTTPS
- Nomor sertifikat harus unique
- Implementasi rate limiting pada endpoint validasi

### 3. File Access
- Temporary files dibersihkan setelah digunakan
- PDF output tidak disimpan di server
- Validasi input data sebelum generate

## Error Handling

### Common Errors
1. **Template not found**: File template tidak ditemukan
2. **PDF generation failed**: Error saat membuat PDF
3. **QR code generation failed**: Error saat membuat QR code
4. **Invalid input data**: Data input tidak valid

### Error Responses
```json
{
    "error": "Failed to generate certificate",
    "message": "Template file not found: custom_template.pdf"
}
```

## Performance Optimization

### 1. Template Caching
- Template PDF di-cache setelah pertama kali digunakan
- Gunakan template yang sama untuk batch generation

### 2. QR Code Optimization
- Generate QR code sesuai kebutuhan
- Cleanup temporary files
- Optimize QR code size

### 3. Memory Management
- Gunakan FPDI dengan efisien
- Bersihkan memory setelah generate PDF
- Batasi concurrent generation

## Testing

### Unit Tests
```php
public function test_certificate_generation()
{
    $data = [
        'student_name' => 'Test Student',
        'student_id' => 'TEST001',
        'activity_title' => 'Test Activity',
        'date' => '2024-12-08',
        'template_file' => 'default_template.pdf',
        'academic_year' => '2024/2025'
    ];
    
    $response = $this->post('/certificate/generate', $data);
    
    $response->assertStatus(200);
    $response->assertHeader('Content-Type', 'application/pdf');
}
```

### Integration Tests
```php
public function test_qr_code_validation()
{
    $certificateNumber = '202412340001';
    
    $response = $this->get("/certificate/validate/{$certificateNumber}");
    
    $response->assertStatus(200);
    $response->assertJson([
        'valid' => true,
        'certificate_number' => $certificateNumber
    ]);
}
```

## Production Deployment

### 1. Environment Setup
```env
# PDF Generation
PDF_TIMEOUT=30
PDF_MEMORY_LIMIT=256M

# QR Code
QRCODE_SIZE=150
QRCODE_ERROR_CORRECTION=M

# Storage
CERTIFICATE_STORAGE_PATH=certificates
TEMPLATE_STORAGE_PATH=certificates/templates
```

### 2. Server Requirements
- PHP GD extension
- ImageMagick (optional)
- Sufficient memory for PDF processing
- Write permissions to storage directories

### 3. Security Headers
```nginx
# Nginx configuration
location /certificate/validate/ {
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
}
```

## Migration from PHP Native

Jika migrasi dari sistem PHP native seperti contoh yang diberikan:

### 1. Data Mapping
```php
// Old PHP native function
function CetakSertifikat0($w, $pdf) {
    $NomerSertifikat = GetaField('kegiatanmhsw', 'KegiatanMhswID', $w['KegiatanMhswID'], 'NomerSertifikat');
    // ...
}

// New Laravel implementation
public function generateFromLegacyData($kegiatanMhswId) {
    $kegiatan = KegiatanMhsw::find($kegiatanMhswId);
    
    $data = [
        'student_name' => $kegiatan->mahasiswa->nama,
        'student_id' => $kegiatan->mahasiswa->nim,
        'certificate_number' => $kegiatan->nomor_sertifikat,
        'activity_title' => $kegiatan->kegiatan->nama,
        'role' => $kegiatan->sebagai,
        'date' => $kegiatan->tanggal,
        'template_file' => $kegiatan->kegiatan->file,
        'academic_year' => $kegiatan->tahun->nama
    ];
    
    return $this->generateCertificate(new Request($data));
}
```

### 2. Database Schema
```sql
-- Migration untuk menyimpan data sertifikat
CREATE TABLE certificates (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    certificate_number VARCHAR(255) UNIQUE,
    student_name VARCHAR(255),
    student_id VARCHAR(255),
    activity_title TEXT,
    role VARCHAR(255),
    issue_date DATE,
    template_file VARCHAR(255),
    academic_year VARCHAR(255),
    qr_validation_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Support & Maintenance

### Logs
```php
// Certificate generation logs
Log::info('Certificate generated', [
    'student_id' => $data['student_id'],
    'certificate_number' => $certificateNumber,
    'template' => $data['template_file']
]);
```

### Monitoring
- Monitor PDF generation time
- Track QR code validation requests
- Monitor storage usage
- Alert on generation failures

### Backup
- Backup template files
- Backup certificate database
- Regular cleanup of temporary files

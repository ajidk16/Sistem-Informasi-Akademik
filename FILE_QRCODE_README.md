# QR Code Generator & Scanner Documentation

## Overview
Sistem QR Code Generator dan Scanner yang terintegrasi dengan Laravel dan React untuk aplikasi SIAKAD. Menggunakan package `simplesoftwareio/simple-qrcode` untuk backend generation, `html5-qrcode` untuk camera scanning, dan `@zxing/library` untuk file scanning.

## Installation

### 1. Install Backend Package
```bash
composer require simplesoftwareio/simple-qrcode
```

### 2. Install Frontend Packages
```bash
npm install html5-qrcode @zxing/library
```

### 3. Publish Config (Optional)
```bash
php artisan vendor:publish --provider="SimpleSoftwareIO\QrCode\QrCodeServiceProvider"
```

## Features

### 1. Interactive QR Code Generator
- **URL**: `/qrcode`
- **Description**: Halaman interaktif untuk generate QR code dengan berbagai kustomisasi
- **Features**:
  - Custom text/URL input
  - Size selection (128px, 256px, 512px, 1024px)
  - Format selection (PNG, SVG, EPS)
  - Error correction levels (L, M, Q, H)
  - Logo overlay option
  - Quick presets (Website, Contact, WiFi, Location)

### 2. QR Code API Endpoint
- **URL**: `/qrcode/generate`
- **Method**: GET
- **Description**: API endpoint untuk generate QR code programmatically

#### Parameters:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `text` | string | required | Content to encode |
| `size` | integer | 256 | Size in pixels |
| `format` | string | png | Output format (png, svg, eps) |
| `error_correction` | string | M | Error correction (L, M, Q, H) |
| `with_logo` | boolean | false | Include logo overlay |

#### Examples:
```javascript
// Simple QR Code
const qrUrl = '/qrcode/generate?text=https://siakad.com&size=256';

// QR Code with logo
const qrUrlWithLogo = '/qrcode/generate?text=https://siakad.com&size=512&with_logo=true';

// High quality QR Code
const qrUrlHQ = '/qrcode/generate?text=https://siakad.com&size=1024&error_correction=H';
```

### 3. Demo Page
- **URL**: `/qrcode/demo`
- **Description**: Halaman yang menunjukkan berbagai contoh implementasi QR code

### 4. QR Code Scanner
- **URL**: `/qrcode/scan`
- **Description**: Halaman untuk memindai QR code menggunakan kamera perangkat atau file gambar

### 3. QR Code Scanner (Camera)
- **URL**: `/qrcode/scanner`
- **Description**: Halaman untuk scan QR code menggunakan kamera atau upload file
- **Features**:
  - Real-time camera scanning
  - Camera permission handling
  - File upload scanning (JPG, PNG, GIF, WebP)
  - Scan result history
  - Content type detection (URL, Email, Phone, WiFi, etc.)
  - Copy to clipboard functionality
  - Auto-open URLs/emails/phone numbers

### 4. Attendance Scanner
- **URL**: `/qrcode/attendance`
- **Description**: Example implementation untuk absensi mahasiswa
- **Features**:
  - Student QR validation
  - Attendance tracking
  - Late detection
  - Export to CSV
  - Mock student database
  - Session management

## Usage Examples

### 1. Basic Usage in React Component
```tsx
export function MyComponent() {
    const [qrText, setQrText] = useState('https://siakad.com');
    
    return (
        <div>
            <input 
                value={qrText} 
                onChange={(e) => setQrText(e.target.value)} 
            />
            <img 
                src={`/qrcode/generate?text=${encodeURIComponent(qrText)}&size=256`}
                alt="QR Code" 
                className="w-64 h-64"
            />
        </div>
    );
}
```

### 2. Contact vCard QR Code
```tsx
const generateContactQR = (contact) => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
ORG:${contact.organization}
TEL:${contact.phone}
EMAIL:${contact.email}
URL:${contact.website}
END:VCARD`;
    
    return `/qrcode/generate?text=${encodeURIComponent(vcard)}&size=256`;
};
```

### 3. WiFi QR Code
```tsx
const generateWifiQR = (ssid, password, security = 'WPA') => {
    const wifiConfig = `WIFI:T:${security};S:${ssid};P:${password};;`;
    return `/qrcode/generate?text=${encodeURIComponent(wifiConfig)}&size=256`;
};
```

### 4. Location QR Code
```tsx
const generateLocationQR = (lat, lng, label) => {
    const location = `geo:${lat},${lng}?q=${encodeURIComponent(label)}`;
    return `/qrcode/generate?text=${encodeURIComponent(location)}&size=256`;
};
```

### 5. QR Code Scanner Component
```tsx
import { Html5QrcodeScanner } from "html5-qrcode/minified";

export function QrCodeScanner() {
    const scannerRef = useRef(null);

    useEffect(() => {
        const html5QrCode = new Html5Qrcode("reader");
        html5QrCode.start(
            { facingMode: "ENVIRONMENT" },
            {
                fps: 10,
                qrbox: 250,
            },
            (decodedText, decodedResult) => {
                console.log(`Decoded text: ${decodedText}`, decodedResult);
                // Handle the scanned QR code data
            },
            (errorMessage) => {
                // parse error, ignore it
            }
        ).catch((err) => {
            // Start failed, handle it.
        });

        return () => {
            html5QrCode.stop().catch((err) => {
                // Stop failed, handle it.
            });
        };
    }, []);

    return <div id="reader" style={{ width: "500px" }} />;
}
```

## Controller Methods

### SocialiteController Methods:

#### `qrcodePage()`
```php
public function qrcodePage()
{
    $qrData = [
        'website' => 'https://siakad.com',
        'profile' => route('dashboard'),
        // ... other presets
    ];

    return inertia('qrcode/index', [
        'qrData' => $qrData,
        'qrEndpoint' => route('qrcode.generate')
    ]);
}
```

#### `generateQrCode(Request $request)`
```php
public function generateQrCode(Request $request)
{
    $text = $request->input('text', 'https://siakad.com');
    $size = $request->input('size', 256);
    $format = $request->input('format', 'png');
    $errorCorrection = $request->input('error_correction', 'M');
    $withLogo = $request->input('with_logo', false);

    $qrCode = QrCode::size($size)
        ->format($format)
        ->errorCorrection($errorCorrection);

    if ($withLogo && file_exists(public_path('assets/images/sci-logo.png'))) {
        $qrCode->merge(public_path('assets/images/sci-logo.png'), 0.3, true);
    }

    $data = $qrCode->generate($text);

    return response($data)
        ->header('Content-type', "image/{$format}")
        ->header('Content-Disposition', 'inline; filename="qrcode.' . $format . '"');
}
```

## Custom QR Code Types

### 1. Student ID QR Code
```php
public function generateStudentQR($studentId)
{
    $student = Student::find($studentId);
    $studentData = [
        'id' => $student->id,
        'name' => $student->name,
        'nim' => $student->nim,
        'program' => $student->program->name,
        'faculty' => $student->faculty->name,
    ];
    
    return QrCode::size(256)
        ->generate(json_encode($studentData));
}
```

### 2. Event QR Code
```php
public function generateEventQR($eventId)
{
    $event = Event::find($eventId);
    $eventUrl = route('events.show', $eventId);
    
    return QrCode::size(512)
        ->merge(public_path('assets/images/event-logo.png'))
        ->generate($eventUrl);
}
```

## Error Correction Levels

| Level | Recovery Capability | Use Case |
|-------|-------------------|----------|
| L | ~7% | Clean environments |
| M | ~15% | General use (default) |
| Q | ~25% | Dirty environments |
| H | ~30% | Very dirty environments, with logo |

## Best Practices

1. **Size Selection**:
   - 128px: Small displays, basic text
   - 256px: Standard use, websites
   - 512px: High quality, with logo
   - 1024px: Print quality, posters

2. **Error Correction**:
   - Use 'H' level when adding logo
   - Use 'M' for general purpose
   - Use 'L' only for clean environments

3. **Logo Integration**:
   - Keep logo size under 30% of QR code
   - Use high contrast logos
   - Test scanability after adding logo

4. **Content Guidelines**:
   - Keep URLs short
   - Use URL shorteners for long links
   - Test with multiple QR scanners

## Routes

```php
// QR Code routes
Route::get('/qrcode', [SocialiteController::class, 'qrcodePage'])->name('qrcode.page');
Route::get('/qrcode/generate', [SocialiteController::class, 'generateQrCode'])->name('qrcode.generate');
Route::get('/qrcode/demo', function () {
    return Inertia::render('qrcode/demo');
})->name('qrcode.demo');
```

## Files Structure

```
app/Http/Controllers/Auth/
├── SocialiteController.php (QR methods added)

resources/js/pages/qrcode/
├── index.tsx (Interactive generator)
├── demo.tsx (Usage examples)
└── scanner.tsx (QR Code scanner)

public/assets/images/
└── sci-logo.png (Logo for QR overlay)
```

## Testing

### 1. Basic QR Code Test
```bash
curl "http://localhost/qrcode/generate?text=test&size=256" --output test.png
```

### 2. QR Code with Logo Test
```bash
curl "http://localhost/qrcode/generate?text=test&size=512&with_logo=true" --output test-logo.png
```

### 3. Unit Test Example
```php
public function test_qr_code_generation()
{
    $response = $this->get('/qrcode/generate?text=test');
    
    $response->assertStatus(200);
    $response->assertHeader('Content-Type', 'image/png');
}
```

## Troubleshooting

### Common Issues:

1. **Logo not appearing**:
   - Check if `public/assets/images/sci-logo.png` exists
   - Ensure proper file permissions

2. **QR Code not scannable**:
   - Try higher error correction level
   - Reduce logo size
   - Increase QR code size

3. **Performance issues**:
   - Cache generated QR codes
   - Use appropriate size for use case
   - Consider background job for bulk generation

## License
This QR Code implementation uses `simplesoftwareio/simple-qrcode` package which is licensed under MIT License.

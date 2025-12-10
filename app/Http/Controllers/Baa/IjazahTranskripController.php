<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Models\Mahasiswa;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use setasign\Fpdi\Fpdi;

class IjazahTranskripController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.ijazah-transkrip.index', only: ['index']),
            new Middleware('permission:baa.ijazah-transkrip.create', only: ['create', 'store']),
            new Middleware('permission:baa.ijazah-transkrip.update', only: ['edit', 'update']),
            new Middleware('permission:baa.ijazah-transkrip.delete', only: ['destroy']),
        ];
    }

    public function index()
    {
        return inertia('baa/ijazah-transkrip/index', [
            'title' => 'Ijazah dan Transkrip',
            'description' => 'Kelola data ijazah dan transkrip mahasiswa',
        ]);
    }

    /**
     * Print ijazah mahasiswa
     */
    public function printIjazah(Request $request, $mahasiswaId)
    {
        try {
            // Ambil data mahasiswa
            $mahasiswa = Mahasiswa::with(['prodi', 'biodata'])
                ->where('id', $mahasiswaId)
                ->first();

            if (! $mahasiswa) {
                return response()->json([
                    'success' => false,
                    'message' => 'Mahasiswa tidak ditemukan',
                ], 404);
            }

            // Cek apakah mahasiswa sudah lulus
            if (empty($mahasiswa->tahun_lulus)) {
                return response()->json([
                    'success' => false,
                    'message' => "Mahasiswa dengan NIM: {$mahasiswa->nim} Belum Lulus/Tidak terdaftar dikelulusan Wisudawan. Masukkan pendataan di BAA > Administrasi Wisudawan",
                ], 400);
            }

            $jenis = $request->get('jenis', 2); // 1 = Sementara, 2 = Asli

            // Tentukan file template ijazah
            $templateFile = $this->getTemplateFile($mahasiswa, $jenis);

            if (! file_exists($templateFile)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Template ijazah tidak ditemukan',
                ], 404);
            }

            // Generate PDF
            $pdf = $this->generateIjazahPdf($mahasiswa, $templateFile, $jenis);

            // Output PDF
            return response($pdf->Output('S'), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="ijazah_'.$mahasiswa->nim.'.pdf"',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get template file path
     */
    private function getTemplateFile($mahasiswa, $jenis)
    {
        $templatePath = storage_path('app/templates/ijazah/');

        if ($jenis == 1) {
            // Ijazah Sementara
            return $templatePath.'Sementara'.$mahasiswa->file_ijazah.'.pdf';
        } else {
            // Ijazah Asli
            return $templatePath.$mahasiswa->file_ijazah.'.pdf';
        }
    }

    /**
     * Generate PDF ijazah
     */
    private function generateIjazahPdf($mahasiswa, $templateFile, $jenis)
    {
        $pdf = new Fpdi('L', 'mm', 'Legal');
        $pdf->AddPage();

        // Import template
        $pdf->setSourceFile($templateFile);
        $tplIdx = $pdf->importPage(1);
        $pdf->useTemplate($tplIdx, 0, 0, 290);

        // Isi data ijazah
        $this->fillIjazahData($pdf, $mahasiswa, $jenis);

        // Tambah label jika diperlukan
        if ($jenis == 2) {
            $this->addLabel($pdf, $mahasiswa);
        }

        return $pdf;
    }

    /**
     * Fill ijazah data
     */
    private function fillIjazahData($pdf, $mahasiswa, $jenis)
    {
        // Set font
        $pdf->SetFont('Arial', '', 12);
        $pdf->SetTextColor(0, 0, 0);

        // Koordinat untuk text (sesuaikan dengan template)
        $coordinates = $this->getCoordinates($jenis);

        // Isi data mahasiswa
        $pdf->SetXY($coordinates['nama']['x'], $coordinates['nama']['y']);
        $pdf->Cell(0, 0, strtoupper($mahasiswa->biodata->nama_lengkap ?? $mahasiswa->nama));

        $pdf->SetXY($coordinates['nim']['x'], $coordinates['nim']['y']);
        $pdf->Cell(0, 0, $mahasiswa->nim);

        $pdf->SetXY($coordinates['tempat_lahir']['x'], $coordinates['tempat_lahir']['y']);
        $pdf->Cell(0, 0, $mahasiswa->biodata->tempat_lahir ?? '');

        $pdf->SetXY($coordinates['tanggal_lahir']['x'], $coordinates['tanggal_lahir']['y']);
        $pdf->Cell(0, 0, $this->formatTanggal($mahasiswa->biodata->tanggal_lahir ?? ''));

        $pdf->SetXY($coordinates['prodi']['x'], $coordinates['prodi']['y']);
        $pdf->Cell(0, 0, $mahasiswa->prodi->nama_prodi ?? '');

        if ($jenis == 2) {
            // Data tambahan untuk ijazah asli
            $pdf->SetXY($coordinates['tanggal_lulus']['x'], $coordinates['tanggal_lulus']['y']);
            $pdf->Cell(0, 0, $this->formatTanggal($mahasiswa->tanggal_lulus ?? ''));

            $pdf->SetXY($coordinates['gelar']['x'], $coordinates['gelar']['y']);
            $pdf->Cell(0, 0, $mahasiswa->gelar ?? '');
        }
    }

    /**
     * Get coordinates for text placement
     */
    private function getCoordinates($jenis)
    {
        if ($jenis == 1) {
            // Koordinat untuk ijazah sementara
            return [
                'nama' => ['x' => 50, 'y' => 120],
                'nim' => ['x' => 50, 'y' => 135],
                'tempat_lahir' => ['x' => 50, 'y' => 150],
                'tanggal_lahir' => ['x' => 150, 'y' => 150],
                'prodi' => ['x' => 50, 'y' => 165],
            ];
        } else {
            // Koordinat untuk ijazah asli
            return [
                'nama' => ['x' => 60, 'y' => 130],
                'nim' => ['x' => 60, 'y' => 145],
                'tempat_lahir' => ['x' => 60, 'y' => 160],
                'tanggal_lahir' => ['x' => 160, 'y' => 160],
                'prodi' => ['x' => 60, 'y' => 175],
                'tanggal_lulus' => ['x' => 60, 'y' => 190],
                'gelar' => ['x' => 60, 'y' => 205],
            ];
        }
    }

    /**
     * Add label to PDF
     */
    private function addLabel($pdf, $mahasiswa)
    {
        $pdf->SetFont('Arial', 'B', 8);
        $pdf->SetTextColor(255, 0, 0);

        // Tambah label di pojok kanan atas
        $pdf->SetXY(250, 20);
        $pdf->Cell(0, 0, 'ASLI');

        // Reset color
        $pdf->SetTextColor(0, 0, 0);
    }

    /**
     * Format tanggal ke bahasa Indonesia
     */
    private function formatTanggal($tanggal)
    {
        if (empty($tanggal)) {
            return '';
        }

        $bulan = [
            1 => 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
        ];

        $date = date_create($tanggal);
        $hari = date_format($date, 'd');
        $bulanNama = $bulan[(int) date_format($date, 'm')];
        $tahun = date_format($date, 'Y');

        return $hari.' '.$bulanNama.' '.$tahun;
    }
}

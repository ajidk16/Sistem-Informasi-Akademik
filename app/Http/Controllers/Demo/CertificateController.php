<?php

namespace App\Http\Controllers\Demo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use setasign\Fpdi\Fpdi;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class CertificateController extends Controller
{
    /**
     * Generate and download certificate with QR code
     */
    public function generateCertificate(Request $request)
    {
        try {
            // Validate request
            $request->validate([
                'student_name' => 'required|string',
                'student_id' => 'required|string',
                'certificate_number' => 'nullable|string',
                'activity_title' => 'required|string',
                'role' => 'nullable|string',
                'date' => 'required|date',
                'template_file' => 'required|string',
                'academic_year' => 'required|string',
            ]);

            $data = $request->all();
            // Generate certificate number if not provided
            if (empty($data['certificate_number'])) {
                $data['certificate_number'] = $this->generateCertificateNumber();
            }

            // Generate PDF
            $pdfContent = $this->createCertificatePDF($data);

            // Return PDF as download
            return response($pdfContent)
                ->header('Content-Type', 'application/pdf')
                ->header('Content-Disposition', 'attachment; filename="certificate_' . $data['student_id'] . '.pdf"');
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to generate certificate: ' . $e->getMessage()], 500);
        }
    }

    /**
     * Preview certificate without download
     */
    public function previewCertificate(Request $request)
    {
        try {
            $request->validate([
                'student_name' => 'required|string',
                'student_id' => 'required|string',
                'certificate_number' => 'nullable|string',
                'activity_title' => 'required|string',
                'role' => 'nullable|string',
                'date' => 'required|date',
                'template_file' => 'required|string',
                'academic_year' => 'required|string',
            ]);

            $data = $request->all();

            if (empty($data['certificate_number'])) {
                $data['certificate_number'] = $this->generateCertificateNumber();
            }

            $pdfContent = $this->createCertificatePDF($data);

            return response($pdfContent)
                ->header('Content-Type', 'application/pdf')
                ->header('Content-Disposition', 'inline; filename="certificate_preview.pdf"');
        } catch (\Exception $e) {

            return response()->json(['error' => 'Failed to preview certificate ' . $e->getMessage()], 500);
        }
    }

    /**
     * Create certificate PDF using FPDI
     */
    private function createCertificatePDF($data)
    {
        // Initialize FPDI
        $pdf = new Fpdi;

        // Add page in landscape orientation
        $pdf->AddPage('L');

        // Import existing PDF template

        $templatePath = storage_path($data['path'] ? $data['path'] : '');

        if (! file_exists($templatePath)) {
            throw new \Exception('Certificate template not found: sert.pdf');
        }

        $pdf->setSourceFile($templatePath);
        $tplIdx = $pdf->importPage(1);
        $pdf->useTemplate($tplIdx);

        // Set font and text color
        $pdf->SetFont('Arial', '', 15);
        $pdf->SetTextColor(0, 0, 0);

        // Certificate dimensions - A4 landscape
        $pageWidth = 297; // A4 landscape width in mm

        // Position cursor and add certificate number
        $pdf->SetXY(0, 65);
        $pdf->Cell($pageWidth, 10, 'Nomor.: ' . $data['certificate_number'], 0, 1, 'C');

        // Add student name (larger font with Calligrapher styling)
        $pdf->SetXY(0, 90);

        // Try to use Calligrapher font if available, fallback to Arial Bold
        try {
            // Check if Calligrapher font file exists
            $calligrapherFontPath = public_path('assets/fonts/calligra.php');
            if (file_exists($calligrapherFontPath)) {
                $pdf->AddFont('Calligrapher', '', $calligrapherFontPath);
                $pdf->SetFont('Calligrapher', '', 26);
            } else {
                // Fallback to Arial Bold with larger size for elegance
                $pdf->SetFont('Arial', 'B', 20);
            }
        } catch (\Exception $e) {
            // Fallback if font loading fails
            $pdf->SetFont('Arial', 'B', 20);
        }

        $pdf->Cell($pageWidth, 10, $data['student_name'], 0, 1, 'C');

        // Add student ID
        $pdf->SetXY(0, 100);
        $pdf->SetFont('Arial', '', 12);
        $pdf->Cell($pageWidth, 10, $data['student_id'], 0, 1, 'C');

        // Add activity description
        $pdf->SetXY(10, 135);

        // Fallback to Arial Bold with larger size for elegance
        $pdf->SetFont('Arial', 'B', 16);
        $activityText = $this->buildActivityText($data);
        $pdf->Cell($pageWidth, 10, $activityText, 0, 1, 'C');

        // Add date
        $pdf->SetXY(0, 145);
        $pdf->SetFont('Arial', '', 12);
        $dateText = $this->formatDate($data['date']);
        $pdf->Cell($pageWidth, 10, $dateText, 0, 1, 'C');

        // Generate and add QR code
        $this->addQRCode($pdf, $data);

        return $pdf->Output('S'); // Return as string
    }

    /**
     * Generate QR code and add to PDF
     */
    private function addQRCode($pdf, $data)
    {
        try {
            // Create validation URL for QR code
            // $validationUrl = config('app.url') . '/certificate/validate/' . $data['certificate_number'];
            $validationUrl = 'siakad.syntaxdev.my.id/';

            // Generate QR code as PNG with logo
            $qrCode = QrCode::format('png')
                ->size(100)
                ->errorCorrection('M');

            // Add logo if exists (same as SocialiteController)
            if (file_exists(public_path('assets/images/sci-logo.png'))) {
                $qrCode->merge(public_path('assets/images/sci-logo.png'), 0.3, true);
            }

            $qrCodeData = $qrCode->generate($validationUrl);

            // Save QR code to temporary file
            $tempDir = storage_path('app/temp');
            if (! file_exists($tempDir)) {
                mkdir($tempDir, 0755, true);
            }

            $qrPath = $tempDir . '/qr_' . $data['student_id'] . '_' . time() . '.png';
            file_put_contents($qrPath, $qrCodeData);

            // Add QR code to PDF
            if (file_exists($qrPath)) {
                // Position QR code in top-right corner (adjusted for A4 landscape)
                $pdf->Image($qrPath, 240, 25, 35, 35);

                // Add "Printed by" text below QR code
                $pdf->SetXY(240, 65);
                $pdf->SetFont('Arial', '', 6);
                $pdf->Cell(35, 5, 'Printed by ' . (Auth::user()->name ?? 'System'), 0, 1, 'C');

                // Clean up temporary file
                unlink($qrPath);
            }
        } catch (\Exception $e) {
            Log::warning('Failed to add QR code to certificate: ' . $e->getMessage());
            // Continue without QR code if generation fails
        }
    }

    /**
     * Build activity description text
     */
    private function buildActivityText($data)
    {

        $text = '';
        if (! empty($data['role'])) {
            $text .= ' sebagai ' . $data['role'];
        }

        $text .= ' pada Tahun Akademik ' . $data['academic_year'];

        return $text;
    }

    /**
     * Format date to Indonesian format
     */
    private function formatDate($date)
    {
        $months = [
            1 => 'Januari',
            2 => 'Februari',
            3 => 'Maret',
            4 => 'April',
            5 => 'Mei',
            6 => 'Juni',
            7 => 'Juli',
            8 => 'Agustus',
            9 => 'September',
            10 => 'Oktober',
            11 => 'November',
            12 => 'Desember',
        ];

        $dateObj = \Carbon\Carbon::parse($date);
        $day = $dateObj->day;
        $month = $months[$dateObj->month];
        $year = $dateObj->year;

        return "Cirebon, $day $month $year";
    }

    /**
     * Generate unique certificate number
     */
    private function generateCertificateNumber()
    {
        $year = date('Y');
        $month = date('m');
        $sequence = str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

        return "$year$month$sequence";
    }

    /**
     * Validate certificate by number
     */
    public function validateCertificate($certificateNumber)
    {
        // This would typically check against database
        // For now, return basic validation info
        return response()->json([
            'valid' => true,
            'certificate_number' => $certificateNumber,
            'message' => 'Certificate is valid',
            'validation_date' => now()->toISOString(),
        ]);
    }

    /**
     * Show certificate generation form
     */
    public function showForm()
    {
        return inertia('certificates/generator');
    }
}

import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import AppLayout from '@/layouts/app-layout';
import {
    FileText,
    Download,
    Eye,
    Calendar,
    User,
    Award,
    QrCode,
    AlertCircle
} from 'lucide-react';


interface CertificateData {
    student_name: string;
    student_id: string;
    certificate_number: string;
    activity_title: string;
    role: string;
    date: string;
    template_file: string;
    academic_year: string;
}

export default function CertificateGenerator() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isPreviewing, setIsPreviewing] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<CertificateData>({
        student_name: '',
        student_id: '',
        certificate_number: '',
        activity_title: '',
        role: '',
        date: '',
        template_file: 'default_template.pdf',
        academic_year: '2024/2025'
    });

    const templateOptions = [
        { value: 'default_template.pdf', label: 'Template Default' },
        { value: 'seminar_template.pdf', label: 'Template Seminar' },
        { value: 'workshop_template.pdf', label: 'Template Workshop' },
        { value: 'competition_template.pdf', label: 'Template Kompetisi' }
    ];

    const academicYearOptions = [
        { value: '2024/2025', label: '2024/2025' },
        { value: '2023/2024', label: '2023/2024' },
        { value: '2022/2023', label: '2022/2023' }
    ];

    const handleGenerateCertificate = async () => {
        setIsGenerating(true);

        try {
            const response = await fetch('/certificate/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `certificate_${data.student_id}.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            } else {
                console.error('Failed to generate certificate');
            }
        } catch (error) {
            console.error('Error generating certificate:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePreviewCertificate = async () => {
        setIsPreviewing(true);

        try {
            const response = await fetch('/certificate/preview', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                window.open(url, '_blank');
                window.URL.revokeObjectURL(url);
            } else {
                console.error('Failed to preview certificate');
            }
        } catch (error) {
            console.error('Error previewing certificate:', error);
        } finally {
            setIsPreviewing(false);
        }
    };

    const fillSampleData = () => {
        setData({
            student_name: 'Syahrizal',
            student_id: '23010130',
            certificate_number: '',
            activity_title: 'Orientasi Bersama Mahasiswa Baru dengan tema "Kampus Lokal Reputasi Global"',
            role: 'Peserta',
            date: '2024-09-28',
            template_file: 'default_template.pdf',
            academic_year: '2024/2025'
        });
    };

    return (
        <>
            <Head title="Certificate Generator" />

            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                        <Award className="h-8 w-8" />
                        Certificate Generator
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Generate certificates with QR code validation
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Certificate Information
                                </CardTitle>
                                <CardDescription>
                                    Fill in the details to generate a certificate
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Student Information */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        Student Information
                                    </h3>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="student_name">Student Name *</Label>
                                            <Input
                                                id="student_name"
                                                value={data.student_name}
                                                onChange={(e) => setData('student_name', e.target.value)}
                                                placeholder="Enter student name"
                                                className={errors.student_name ? 'border-red-500' : ''}
                                            />
                                            {errors.student_name && (
                                                <p className="text-red-500 text-sm mt-1">{errors.student_name}</p>
                                            )}
                                        </div>

                                        <div>
                                            <Label htmlFor="student_id">Student ID *</Label>
                                            <Input
                                                id="student_id"
                                                value={data.student_id}
                                                onChange={(e) => setData('student_id', e.target.value)}
                                                placeholder="Enter student ID"
                                                className={errors.student_id ? 'border-red-500' : ''}
                                            />
                                            {errors.student_id && (
                                                <p className="text-red-500 text-sm mt-1">{errors.student_id}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Certificate Details */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <Award className="h-4 w-4" />
                                        Certificate Details
                                    </h3>

                                    <div>
                                        <Label htmlFor="certificate_number">Certificate Number</Label>
                                        <Input
                                            id="certificate_number"
                                            value={data.certificate_number}
                                            onChange={(e) => setData('certificate_number', e.target.value)}
                                            placeholder="Leave empty to auto-generate"
                                        />
                                        <p className="text-sm text-gray-500 mt-1">
                                            Leave empty to auto-generate a unique number
                                        </p>
                                    </div>

                                    <div>
                                        <Label htmlFor="activity_title">Activity Title *</Label>
                                        <Textarea
                                            id="activity_title"
                                            value={data.activity_title}
                                            onChange={(e) => setData('activity_title', e.target.value)}
                                            placeholder="Enter activity title"
                                            rows={3}
                                            className={errors.activity_title ? 'border-red-500' : ''}
                                        />
                                        {errors.activity_title && (
                                            <p className="text-red-500 text-sm mt-1">{errors.activity_title}</p>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="role">Role/Position</Label>
                                            <Input
                                                id="role"
                                                value={data.role}
                                                onChange={(e) => setData('role', e.target.value)}
                                                placeholder="e.g., Peserta, Pembicara, Panitia"
                                            />
                                        </div>

                                        <div>
                                            <Label htmlFor="academic_year">Academic Year *</Label>
                                            <Select value={data.academic_year} onValueChange={(value) => setData('academic_year', value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select academic year" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {academicYearOptions.map((option) => (
                                                        <SelectItem key={option.value} value={option.value}>
                                                            {option.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>

                                {/* Template & Date */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        Template & Date
                                    </h3>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="template_file">Template *</Label>
                                            <Select value={data.template_file} onValueChange={(value) => setData('template_file', value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select template" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {templateOptions.map((option) => (
                                                        <SelectItem key={option.value} value={option.value}>
                                                            {option.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div>
                                            <Label htmlFor="date">Certificate Date *</Label>
                                            <Input
                                                id="date"
                                                type="date"
                                                value={data.date}
                                                onChange={(e) => setData('date', e.target.value)}
                                                className={errors.date ? 'border-red-500' : ''}
                                            />
                                            {errors.date && (
                                                <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4">
                                    <Button
                                        onClick={handlePreviewCertificate}
                                        variant="outline"
                                        disabled={isPreviewing || !data.student_name || !data.student_id}
                                        className="flex-1"
                                    >
                                        {isPreviewing ? (
                                            <>
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2" />
                                                Generating Preview...
                                            </>
                                        ) : (
                                            <>
                                                <Eye className="h-4 w-4 mr-2" />
                                                Preview
                                            </>
                                        )}
                                    </Button>

                                    <Button
                                        onClick={handleGenerateCertificate}
                                        disabled={isGenerating || !data.student_name || !data.student_id}
                                        className="flex-1"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                                                Generating...
                                            </>
                                        ) : (
                                            <>
                                                <Download className="h-4 w-4 mr-2" />
                                                Download Certificate
                                            </>
                                        )}
                                    </Button>
                                </div>

                                <Button
                                    onClick={fillSampleData}
                                    variant="ghost"
                                    className="w-full"
                                >
                                    Fill Sample Data
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Info Section */}
                    <div className="space-y-6">
                        {/* QR Code Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <QrCode className="h-5 w-5" />
                                    QR Code Validation
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-3">
                                    Each certificate includes a QR code for validation.
                                    The QR code contains a unique verification URL.
                                </p>
                                <div className="bg-gray-50 p-3 rounded text-sm">
                                    <strong>Validation URL format:</strong><br />
                                    <code className="text-xs">
                                        {window.location.origin}/certificate/validate/[certificate_number]
                                    </code>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Template Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Template Requirements</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>• Templates must be in PDF format</p>
                                    <p>• Landscape orientation (A4)</p>
                                    <p>• Text will be overlaid on template</p>
                                    <p>• QR code placed in top-right corner</p>
                                </div>

                                <Alert className="mt-4">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription className="text-xs">
                                        Templates should be stored in
                                        <code className="mx-1">storage/app/certificates/templates/</code>
                                    </AlertDescription>
                                </Alert>
                            </CardContent>
                        </Card>

                        {/* Sample Certificate */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Sample Output</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-[4/3] bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
                                    <div className="text-center text-gray-500">
                                        <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                        <p className="text-sm">Certificate Preview</p>
                                        <p className="text-xs">Generated PDF will appear here</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

CertificateGenerator.layout = (page: React.ReactNode) => <AppLayout children={page} />;


import { QrFileScanner } from '@/components/qrcode/qr-file-scanner';
import { QrScanner } from '@/components/qrcode/qr-scanner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Head } from '@inertiajs/react';
import { ExternalLink, FileText, Mail, Phone, QrCode, Wifi } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface ScanResult {
    id: string;
    content: string;
    timestamp: Date;
    type: 'url' | 'email' | 'phone' | 'wifi' | 'text' | 'contact' | 'location';
}

export default function QrCodeScanner() {
    const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);
    const [copiedId, setCopiedId] = useState<string>('');

    // Detect QR code content type
    const detectContentType = (content: string): ScanResult['type'] => {
        if (content.startsWith('http://') || content.startsWith('https://')) {
            return 'url';
        } else if (content.startsWith('mailto:')) {
            return 'email';
        } else if (content.startsWith('tel:')) {
            return 'phone';
        } else if (content.startsWith('WIFI:')) {
            return 'wifi';
        } else if (content.startsWith('geo:')) {
            return 'location';
        } else if (content.includes('BEGIN:VCARD')) {
            return 'contact';
        }
        return 'text';
    };

    const getTypeIcon = (type: ScanResult['type']) => {
        switch (type) {
            case 'url':
                return <ExternalLink className="h-4 w-4" />;
            case 'email':
                return <Mail className="h-4 w-4" />;
            case 'phone':
                return <Phone className="h-4 w-4" />;
            case 'wifi':
                return <Wifi className="h-4 w-4" />;
            case 'location':
                return <MapPin className="h-4 w-4" />;
            case 'contact':
                return <FileText className="h-4 w-4" />;
            default:
                return <FileText className="h-4 w-4" />;
        }
    };

    const getTypeColor = (type: ScanResult['type']) => {
        switch (type) {
            case 'url':
                return 'bg-blue-100 text-blue-800';
            case 'email':
                return 'bg-green-100 text-green-800';
            case 'phone':
                return 'bg-purple-100 text-purple-800';
            case 'wifi':
                return 'bg-orange-100 text-orange-800';
            case 'location':
                return 'bg-red-100 text-red-800';
            case 'contact':
                return 'bg-indigo-100 text-indigo-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleScanSuccess = (result: string) => {
        const scanResult: ScanResult = {
            id: Date.now().toString(),
            content: result,
            timestamp: new Date(),
            type: detectContentType(result),
        };

        console.log('Scan result:', scanResult);

        toast.success('QR code scanned successfully', result);
        setScanHistory((prev) => [scanResult, ...prev]);
    };

    const handleScanError = (error: string) => {
        console.error('Scan error:', error);
    };

    const copyToClipboard = async (content: string, id: string) => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedId(id);
            setTimeout(() => setCopiedId(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const openUrl = (content: string, type: ScanResult['type']) => {
        if (type === 'url') {
            window.open(content, '_blank');
        } else if (type === 'email') {
            window.open(content, '_self');
        } else if (type === 'phone') {
            window.open(content, '_self');
        }
    };

    const handleFileUpload = (result: string, file: File) => {
        console.log('File scan result:', result);
        console.log('File info:', file.name, file.size);
        handleScanSuccess(result);
    };

    const clearHistory = () => {
        setScanHistory([]);
    };

    return (
        <>
            <Head title="QR Code Scanner" />

            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-900">
                        <QrCode className="h-8 w-8" />
                        QR Code Scanner
                    </h1>
                    <p className="mt-2 text-gray-600">Scan QR codes using your camera or upload an image file</p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Scanner Section */}
                    <div>
                        <Tabs defaultValue="camera" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="camera">Camera Scanner</TabsTrigger>
                                <TabsTrigger value="upload">Upload Image</TabsTrigger>
                            </TabsList>

                            <TabsContent value="camera" className="mt-6">
                                <QrScanner
                                    onScanSuccess={handleScanSuccess}
                                    onScanError={handleScanError}
                                    width={300}
                                    height={300}
                                    fps={10}
                                    verbose={false}
                                />
                            </TabsContent>

                            <TabsContent value="upload" className="mt-6">
                                <QrFileScanner onScanSuccess={handleFileUpload} onScanError={handleScanError} maxFileSize={5} />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </>
    );
}

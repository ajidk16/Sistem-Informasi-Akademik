import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Download, QrCode as QrCodeIcon, Share2 } from 'lucide-react';

interface QrCodePageProps {
    qrData: {
        website: string;
        profile: string;
        contact: string;
        phone: string;
        wifi: string;
        vcard: string;
        location: string;
    };
    qrEndpoint: string;
}

export default function QrCodePage({ qrData, qrEndpoint }: QrCodePageProps) {
    const [qrText, setQrText] = useState(qrData.website);
    const [qrSize, setQrSize] = useState('256');
    const [qrFormat, setQrFormat] = useState('png');
    const [errorCorrection, setErrorCorrection] = useState('M');
    const [withLogo, setWithLogo] = useState(false);
    const [qrUrl, setQrUrl] = useState('');

    const generateQrCode = () => {
        const params = new URLSearchParams({
            text: qrText,
            size: qrSize,
            format: qrFormat,
            error_correction: errorCorrection,
            with_logo: withLogo.toString()
        });

        const url = `${qrEndpoint}?${params.toString()}`;
        console.log('Generated QR Code URL:', qrEndpoint);
        setQrUrl(url);
    };

    console.log('QR Code URL:', qrUrl);

    const handlePresetClick = (text: string) => {
        setQrText(text);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(qrText);
    };

    const downloadQrCode = () => {
        if (qrUrl) {
            const link = document.createElement('a');
            link.href = qrUrl;
            link.download = `qrcode.${qrFormat}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <>
            <Head title="QR Code Generator" />

            <div className="container mx-auto p-6 max-w-6xl">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <QrCodeIcon className="h-8 w-8" />
                        QR Code Generator
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Generate custom QR codes for various purposes
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Generator Panel */}
                    <Card>
                        <CardHeader>
                            <CardTitle>QR Code Configuration</CardTitle>
                            <CardDescription>
                                Customize your QR code settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="qr-text">Content</Label>
                                <Textarea
                                    id="qr-text"
                                    placeholder="Enter text, URL, or data for QR code"
                                    value={qrText}
                                    onChange={(e) => setQrText(e.target.value)}
                                    rows={4}
                                />
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={copyToClipboard}
                                    className="w-full"
                                >
                                    <Copy className="h-4 w-4 mr-2" />
                                    Copy Content
                                </Button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="size">Size (px)</Label>
                                    <Select value={qrSize} onValueChange={setQrSize}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="128">128px</SelectItem>
                                            <SelectItem value="256">256px</SelectItem>
                                            <SelectItem value="512">512px</SelectItem>
                                            <SelectItem value="1024">1024px</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="format">Format</Label>
                                    <Select value={qrFormat} onValueChange={setQrFormat}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="png">PNG</SelectItem>
                                            <SelectItem value="svg">SVG</SelectItem>
                                            <SelectItem value="eps">EPS</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="error-correction">Error Correction</Label>
                                <Select value={errorCorrection} onValueChange={setErrorCorrection}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="L">Low (7%)</SelectItem>
                                        <SelectItem value="M">Medium (15%)</SelectItem>
                                        <SelectItem value="Q">Quartile (25%)</SelectItem>
                                        <SelectItem value="H">High (30%)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Switch
                                    id="with-logo"
                                    checked={withLogo}
                                    onCheckedChange={setWithLogo}
                                />
                                <Label htmlFor="with-logo">Include Logo</Label>
                            </div>

                            <Button onClick={generateQrCode} className="w-full">
                                <QrCodeIcon className="h-4 w-4 mr-2" />
                                Generate QR Code
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Preview Panel */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Preview</CardTitle>
                            <CardDescription>
                                Your generated QR code will appear here
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {qrUrl ? (
                                <div className="space-y-4">
                                    <div className="flex justify-center p-4 bg-gray-50 rounded-lg">
                                        <img
                                            src={qrUrl}
                                            alt="Generated QR Code"
                                            className="max-w-full h-auto"
                                            style={{ maxHeight: '400px' }}
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button onClick={downloadQrCode} className="flex-1">
                                            <Download className="h-4 w-4 mr-2" />
                                            Download
                                        </Button>
                                        <Button variant="outline" className="flex-1">
                                            <Share2 className="h-4 w-4 mr-2" />
                                            Share
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
                                    <div className="text-center text-muted-foreground">
                                        <QrCodeIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                        <p>Click "Generate QR Code" to see preview</p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>


            </div>
        </>
    );
}

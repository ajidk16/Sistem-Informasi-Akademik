import React, { useState, useRef } from 'react';
import { BrowserQRCodeReader } from '@zxing/library';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, FileImage, CheckCircle, AlertCircle, X } from 'lucide-react';

interface QrFileScannerProps {
    onScanSuccess?: (result: string, file: File) => void;
    onScanError?: (error: string) => void;
    acceptedFileTypes?: string;
    maxFileSize?: number; // in MB
}

export function QrFileScanner({
    onScanSuccess,
    onScanError,
    acceptedFileTypes = "image/*",
    maxFileSize = 5
}: QrFileScannerProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [previewUrl, setPreviewUrl] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const codeReader = new BrowserQRCodeReader();

    const validateFile = (file: File): { isValid: boolean; message?: string } => {
        // Check file size
        if (file.size > maxFileSize * 1024 * 1024) {
            return { isValid: false, message: `File size must be less than ${maxFileSize}MB` };
        }

        // Check file type
        if (!file.type.startsWith('image/')) {
            return { isValid: false, message: 'Please select an image file' };
        }

        return { isValid: true };
    };

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const validation = validateFile(file);
        if (!validation.isValid) {
            setError(validation.message || 'Invalid file');
            return;
        }

        setSelectedFile(file);
        setError('');
        setScanResult('');

        // Create preview URL
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
    };

    const scanFile = async () => {
        if (!selectedFile) {
            setError('Please select a file first');
            return;
        }

        setIsScanning(true);
        setError('');

        try {
            // Create an image element from the file
            const imageUrl = URL.createObjectURL(selectedFile);
            const img = new Image();

            img.onload = async () => {
                try {
                    const result = await codeReader.decodeFromImageUrl(imageUrl);
                    setScanResult(result.getText());
                    onScanSuccess?.(result.getText(), selectedFile);
                    URL.revokeObjectURL(imageUrl);
                } catch (scanError) {
                    const errorMessage = scanError instanceof Error ? scanError.message : 'Failed to scan QR code from image';
                    setError('No QR code found in the image or image quality is too low');
                    onScanError?.(errorMessage);
                    URL.revokeObjectURL(imageUrl);
                } finally {
                    setIsScanning(false);
                }
            };

            img.onerror = () => {
                setError('Failed to load image');
                setIsScanning(false);
                URL.revokeObjectURL(imageUrl);
            };

            img.src = imageUrl;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to process image';
            setError(errorMessage);
            onScanError?.(errorMessage);
            setIsScanning(false);
        }
    };

    const clearFile = () => {
        setSelectedFile(null);
        setScanResult('');
        setError('');
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl('');
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileImage className="h-5 w-5" />
                    File QR Scanner
                </CardTitle>
                <CardDescription>
                    Upload an image file containing a QR code
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* File Input */}
                <div className="space-y-2">
                    <Label htmlFor="qr-file">Select Image File</Label>
                    <Input
                        ref={fileInputRef}
                        id="qr-file"
                        type="file"
                        accept={acceptedFileTypes}
                        onChange={handleFileSelect}
                        disabled={isScanning}
                    />
                    <p className="text-xs text-gray-500">
                        Accepted formats: JPG, PNG, GIF, WebP (max {maxFileSize}MB)
                    </p>
                </div>

                {/* File Preview */}
                {selectedFile && (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <FileImage className="h-8 w-8 text-gray-500" />
                                <div>
                                    <p className="text-sm font-medium truncate max-w-[200px]">
                                        {selectedFile.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {formatFileSize(selectedFile.size)}
                                    </p>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFile}
                                disabled={isScanning}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Image Preview */}
                        {previewUrl && (
                            <div className="flex justify-center">
                                <img
                                    src={previewUrl}
                                    alt="Preview"
                                    className="max-w-full max-h-48 object-contain rounded border"
                                />
                            </div>
                        )}
                    </div>
                )}

                {/* Scan Button */}
                <Button
                    onClick={scanFile}
                    disabled={!selectedFile || isScanning}
                    className="w-full"
                >
                    {isScanning ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Scanning...
                        </>
                    ) : (
                        <>
                            <Upload className="h-4 w-4 mr-2" />
                            Scan QR Code
                        </>
                    )}
                </Button>

                {/* Error Display */}
                {error && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            {error}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Scan Result */}
                {scanResult && (
                    <Alert className="border-green-200 bg-green-50">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">QR Code Found:</span>
                                <Badge variant="secondary">Success</Badge>
                            </div>
                            <div className="p-2 bg-white rounded border text-sm font-mono break-all">
                                {scanResult}
                            </div>
                        </AlertDescription>
                    </Alert>
                )}

                {/* Instructions */}
                <div className="text-xs text-gray-500 space-y-1">
                    <p>• Select a clear image containing a QR code</p>
                    <p>• Ensure the QR code is not blurry or distorted</p>
                    <p>• Good lighting in the image helps accuracy</p>
                </div>
            </CardContent>
        </Card>
    );
}

export default QrFileScanner;

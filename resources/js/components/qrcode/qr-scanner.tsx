import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner, Html5QrcodeScannerConfig, Html5QrcodeResult } from 'html5-qrcode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Camera, CameraOff, CheckCircle, AlertCircle, RotateCcw } from 'lucide-react';

interface QrScannerProps {
    onScanSuccess?: (result: string) => void;
    onScanError?: (error: string) => void;
    width?: number;
    height?: number;
    fps?: number;
    aspectRatio?: number;
    disableFlip?: boolean;
    verbose?: boolean;
}

export function QrScanner({
    onScanSuccess,
    onScanError,
    width = 250,
    height = 250,
    fps = 10,
    aspectRatio = 1.0,
    disableFlip = false,
    verbose = false
}: QrScannerProps) {
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const scannerRef = useRef<Html5QrcodeScanner | null>(null);
    const elementId = 'qr-scanner-container';

    const config: Html5QrcodeScannerConfig = {
        fps,
        qrbox: { width, height },
        aspectRatio,
        disableFlip,
        verbose,
        experimentalFeatures: {
            useBarCodeDetectorIfSupported: true
        },
        rememberLastUsedCamera: true,
        showTorchButtonIfSupported: true,
        showZoomSliderIfSupported: true,
        defaultZoomValueIfSupported: 2,
    };

    const startScanner = async () => {
        try {
            // Check camera permission
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                await navigator.mediaDevices.getUserMedia({ video: true });
                setHasPermission(true);
            }

            if (!scannerRef.current) {
                scannerRef.current = new Html5QrcodeScanner(elementId, config, verbose);
            }

            const onScanSuccessCallback = (decodedText: string, decodedResult: Html5QrcodeResult) => {
                setScanResult(decodedText);
                setError('');
                onScanSuccess?.(decodedText);

                if (verbose) {
                    console.log(`QR Code scan result: ${decodedText}`, decodedResult);
                }
            };

            const onScanFailureCallback = (error: string) => {
                if (verbose) {
                    console.warn(`QR Code scan error: ${error}`);
                }
                // Don't set error for every scan failure, only for permission issues
                if (error.includes('permission') || error.includes('NotAllowedError')) {
                    setError(error);
                    setHasPermission(false);
                    onScanError?.(error);
                }
            };

            scannerRef.current.render(onScanSuccessCallback, onScanFailureCallback);
            setIsScanning(true);
            setError('');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to start camera';
            setError(errorMessage);
            setHasPermission(false);
            onScanError?.(errorMessage);
        }
    };

    const stopScanner = () => {
        if (scannerRef.current) {
            scannerRef.current.clear().catch(console.error);
        }
        setIsScanning(false);
    };

    const resetScanner = () => {
        stopScanner();
        setScanResult('');
        setError('');
        setTimeout(startScanner, 100);
    };

    useEffect(() => {
        return () => {
            stopScanner();
        };
    }, []);

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    QR Code Scanner
                </CardTitle>
                <CardDescription>
                    Scan QR codes using your device camera
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Scanner Container */}
                <div className="relative">
                    <div
                        id={elementId}
                        className={`w-full ${!isScanning ? 'hidden' : ''}`}
                        style={{ minHeight: '300px' }}
                    />

                    {!isScanning && (
                        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                            <Camera className="h-12 w-12 text-gray-400 mb-4" />
                            <p className="text-gray-500 text-center mb-4">
                                Click start to begin scanning QR codes
                            </p>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="flex gap-2">
                    {!isScanning ? (
                        <Button onClick={startScanner} className="flex-1">
                            <Camera className="h-4 w-4 mr-2" />
                            Start Scanner
                        </Button>
                    ) : (
                        <>
                            <Button onClick={stopScanner} variant="destructive" className="flex-1">
                                <CameraOff className="h-4 w-4 mr-2" />
                                Stop Scanner
                            </Button>
                            <Button onClick={resetScanner} variant="outline">
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </>
                    )}
                </div>

                {/* Permission Status */}
                {hasPermission === false && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            Camera permission is required to scan QR codes. Please allow camera access and try again.
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Display */}
                {error && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            Error: {error}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Scan Result */}
                {scanResult && (
                    <Alert className="border-green-200 bg-green-50">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                            <div className="flex items-center justify-between">
                                <span className="font-medium">Scan Result:</span>
                                <Badge variant="secondary">Success</Badge>
                            </div>
                            <div className="mt-2 p-2 bg-white rounded border text-sm font-mono break-all">
                                {scanResult}
                            </div>
                        </AlertDescription>
                    </Alert>
                )}

                {/* Scanner Status */}
                <div className="text-center">
                    <Badge variant={isScanning ? "default" : "secondary"}>
                        {isScanning ? "Scanning..." : "Stopped"}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    );
}

export default QrScanner;

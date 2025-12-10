import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { router, usePage } from '@inertiajs/react';
import { DialogTitle } from '@radix-ui/react-dialog';
import { Html5QrcodeResult, Html5QrcodeScanner } from 'html5-qrcode';
import { useCallback, useRef, useState } from 'react';
import { toast } from 'sonner';
import { TypeProps } from '.';

type CameraProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const CameraModal = ({ open, onOpenChange }: CameraProps) => {
    const { krs } = usePage<TypeProps>().props;
    const scannerRef = useRef<Html5QrcodeScanner | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const lastScanResult = useRef<string>('');
    const scanTimeout = useRef<NodeJS.Timeout | null>(null);
    const hasScanned = useRef<boolean>(false);

    const payload = {
        krs_id: krs?.id,
        mahasiswa_id: krs?.mahasiswa_id,
        jadwal_kuliah_id: krs.jadwal_id,
        jadwal_mengajar_id: '',
        jenis_presensi_id: 1,
        tanggal: new Date().toISOString().split('T')[0],
        jam: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        qrcode: false as boolean,
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const config = {
        fps: 10,
        qrbox: { width: 300, height: 300 },
        aspectRatio: 1.0,
        disableFlip: false,
        verbose: false,
        experimentalFeatures: {
            useBarCodeDetectorIfSupported: true,
        },
        rememberLastUsedCamera: true,
        showTorchButtonIfSupported: true,
        showZoomSliderIfSupported: true,
        defaultZoomValueIfSupported: 2,
    };

    const onScanSuccess = useCallback(
        (decodedText: string, decodedResult: Html5QrcodeResult) => {
            if (hasScanned.current || isProcessing || lastScanResult.current === decodedText) {
                return;
            }

            hasScanned.current = true;
            setIsProcessing(true);
            lastScanResult.current = decodedText;

            if (scanTimeout.current) {
                clearTimeout(scanTimeout.current);
            }

            // Parse the QR code data

            // Parse the QR code data
            const url = new URL(decodedText, window.location.origin);
            const jadwalMengajarId = url.searchParams.get('jadwal_mengajar_id');
            const qrcode = url.searchParams.get('qrcode');

            // Update payload
            payload.jadwal_mengajar_id = jadwalMengajarId || '';
            payload.qrcode = true;

            console.log('QR Data:', payload);

            console.log('decodedResult', decodedResult);

            if (qrcode !== '') {
                router.post(route('prodi.presensi-mengajar-dosen.edit.daftar-hadir.update', { id: krs.uuid, id_daftar_hadir: 3 }), payload, {
                    preserveState: true,
                    preserveScroll: true,
                    only: ['data_krs'],
                    onSuccess: () => {
                        toast.success(`QR Code berhasil di-scan: ${decodedText}`);
                    },
                    onError: (errors) => {
                        console.log('errors', errors);
                    },
                });
            }

            if (scannerRef.current) {
                scannerRef.current.clear().catch(console.error);
                onOpenChange(false);
            }

            // Reset after 3 seconds
            scanTimeout.current = setTimeout(() => {
                setIsProcessing(false);
                lastScanResult.current = '';
                hasScanned.current = false;
            }, 3000);
        },
        [isProcessing, router],
    );

    const onScanFailure = useCallback((error: string) => {
        if (error.includes('permission') || error.includes('NotAllowedError')) {
            toast.error('Permission kamera diperlukan untuk scan QR code');
        }
    }, []);

    // Ref callback untuk element container
    const scannerContainerRef = useCallback(
        (element: HTMLDivElement | null) => {
            if (!element || !open) {
                // Cleanup when element is removed or modal closed
                if (scannerRef.current) {
                    scannerRef.current.clear().catch(console.error);
                    scannerRef.current = null;
                }
                setIsProcessing(false);
                lastScanResult.current = '';
                hasScanned.current = false;
                if (scanTimeout.current) {
                    clearTimeout(scanTimeout.current);
                }
                return;
            }

            // Start scanner when element is mounted and modal is open
            if (!scannerRef.current && open) {
                try {
                    scannerRef.current = new Html5QrcodeScanner(element.id, config, false);
                    scannerRef.current.render(onScanSuccess, onScanFailure);
                } catch (error) {
                    console.error('Error starting scanner:', error);
                    toast.error('Gagal memulai scanner');
                }
            }
        },
        [open, config, onScanSuccess, onScanFailure],
    );

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Scan QR Code</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[70svh]">
                    <div className="flex flex-col items-center justify-center p-4">
                        <div id="qr-scanner-modal" ref={scannerContainerRef} className="w-full max-w-md" style={{ minHeight: '400px' }} />
                        {isProcessing && <div className="mt-4 text-center font-medium text-green-600">QR Code berhasil di-scan!</div>}
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default CameraModal;

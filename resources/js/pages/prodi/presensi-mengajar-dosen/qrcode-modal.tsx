import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open?: boolean) => void;
    type?: string;
    editing?: string | undefined;
}

const QRCodeModal = ({ open, onOpenChange, editing }: AddModalProps) => {
    const handleRemove = async () => {
        onOpenChange();
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>QR Pertemuan 1 Materi Isi Materi Pertemuan 1</DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-1 gap-4">
                    <div className="flex justify-center rounded-lg bg-gray-50 p-4">
                        <img src={editing} alt="Generated QR Code" className="h-auto max-w-full" style={{ maxHeight: '400px' }} />
                    </div>
                </div>
                <div className="mt-4 flex justify-center">
                    <Button onClick={handleRemove}>close</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default QRCodeModal;

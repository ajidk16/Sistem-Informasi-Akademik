import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm } from "@inertiajs/react";
import { Trash, X } from "lucide-react";
import Swal from 'sweetalert2';
interface modalDeleteProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    url: string;
}

export function ModalDelete({ open, onOpenChange, url }: modalDeleteProps) {

    const {delete : destroy} = useForm();


    const deleteData = async (url: string) => {
        console.log('Deleting data from URL:', url);
        destroy(url, {
            onSuccess: () => {
                Swal.fire({
                    title: 'Success!',
                    text: 'Data Berhasil dihapus!',
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500
                })
            }
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Konfirmasi Hapus</DialogTitle>
                    <DialogDescription>
                        Apakah anda yakin ingin menghapus data ini?
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center md:justify-end items-center gap-2 mt-2">
                    <DialogClose asChild>
                        <Button variant="danger">
                           <X/> Batal
                        </Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button type="button" variant="default" onClick={() => deleteData(url)}>
                            <Trash/> Hapus
                        </Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
}

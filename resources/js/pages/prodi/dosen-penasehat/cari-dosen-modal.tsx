import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const CariDosenModal = ({ open, onOpenChange }: AddModalProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="md:max-w-xl">
                {/* <ScrollArea className="h-[80svh] w-full"> */}
                <DialogHeader>
                    <DialogTitle>Apabila tidak muncul cek Level Prodi & Kampus</DialogTitle>
                </DialogHeader>
                <TableFilter
                    withFilterPage={true}
                    currentPage={1}
                    perPage={10}
                    url={route('kapmb.setup-pmb.gelombang.index')}
                    placeholder="Cari mahasiswa..."
                />
                <TableCard className="mt-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-8">#</TableHead>
                                <TableHead>NPM/NIM</TableHead>
                                <TableHead>Mahasiswa</TableHead>
                                <TableHead>Kelas</TableHead>
                                <TableHead>PA</TableHead>
                                <TableHead>Cek</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="text-center">1</TableCell>
                                <TableCell>123456789</TableCell>
                                <TableCell className="font-medium">John Doe</TableCell>
                                <TableCell>TI-1A</TableCell>
                                <TableCell>Dr. Smith</TableCell>
                                <TableCell>
                                    <Button onClick={() => console.log('Cek', 1)}>Cek</Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableCard>
            </DialogContent>
            {/* </ScrollArea> */}
        </Dialog>
    );
};

export default CariDosenModal;

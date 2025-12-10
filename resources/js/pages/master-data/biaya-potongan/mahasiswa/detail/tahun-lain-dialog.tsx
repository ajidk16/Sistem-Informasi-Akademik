import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';

type BipotDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

type BipotFormData = {
    from_master: string;
    to_master: string;
};

const TahunLainDialog = ({ open, onOpenChange }: BipotDialogProps) => {
    const { data, setData } = useForm<BipotFormData>({
        from_master: '',
        to_master: '',
    });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Tambah Bipot</DialogTitle>
                </DialogHeader>
                <form>
                    <div className="grid grid-cols-1 gap-4 mb-6">
                        <FilterSelectInput
                            label="Dari Master"
                            name="from_master"
                            placeholder="Pilih Master"
                            options={[
                                { value: 'master1', label: 'Master 1' },
                                { value: 'master2', label: 'Master 2' },
                            ]}
                            value={data.from_master}
                            onChange={(value) => setData('from_master', value)}
                        />
                        <Field
                            label="Ke Master"
                            name="to_master"
                            placeholder="Masukkan Nama Master Baru"
                            value={data.to_master}
                            setValue={(value) => setData('to_master', value)}
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button>Simpan</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default TahunLainDialog;

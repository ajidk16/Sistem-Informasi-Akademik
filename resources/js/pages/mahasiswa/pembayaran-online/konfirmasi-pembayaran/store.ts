import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { create } from 'zustand';

interface HerRegPembayaranState {
    open: boolean;
    type: string;
    editing?: TrxBipotMahasiswa;
    setOpen: (open: boolean) => void;
    setType: (type: string) => void;
    setEditing: (editing?: TrxBipotMahasiswa) => void;
    reset: () => void;
}

const KonfirmasiPembayaranStore = create<HerRegPembayaranState>((set) => ({
    open: false,
    type: '',
    editing: undefined,
    setOpen: (open) => set({ open }),
    setType: (type) => set({ type }),
    setEditing: (editing) => set({ editing }),
    reset: () => set({ open: false, type: '', editing: undefined }),
}));

export default KonfirmasiPembayaranStore;

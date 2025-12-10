import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { create } from 'zustand';

interface HerRegPembayaranState {
    bipot: boolean;
    type: string;
    editing?: TrxBipotMahasiswa;
    setBipot: (bipot: boolean) => void;
    setType: (type: string) => void;
    setEditing: (editing?: TrxBipotMahasiswa) => void;
    reset: () => void;
}

const useHerRegPembayaranStore = create<HerRegPembayaranState>((set) => ({
    bipot: false,
    type: '',
    editing: undefined,
    setBipot: (bipot) => set({ bipot }),
    setType: (type) => set({ type }),
    setEditing: (editing) => set({ editing }),
    reset: () => set({ bipot: false, type: '', editing: undefined }),
}));

export default useHerRegPembayaranStore;

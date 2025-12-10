import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { create } from 'zustand';

interface ModalState {
    isOpen: boolean;
    modalType: string | null;
    modalData: TrxBipotMahasiswa[] | null;
    openModal: (type: string, data?: TrxBipotMahasiswa[]) => void;
    closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
    isOpen: false,
    modalType: null,
    modalData: null,
    openModal: (type: string, data?: TrxBipotMahasiswa[]) =>
        set({
            isOpen: true,
            modalType: type,
            modalData: data || null,
        }),
    closeModal: () =>
        set({
            isOpen: false,
            modalType: null,
            modalData: null,
        }),
}));

import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { create } from 'zustand';

interface ModalState {
    isOpen: boolean;
    modalType: string | null;
    modalData: Mahasiswa | null;
    openModal: (type: string, data?: Mahasiswa | null) => void;
    closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
    isOpen: false,
    modalType: null,
    modalData: null,
    openModal: (type: string, data?: Mahasiswa | null) =>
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

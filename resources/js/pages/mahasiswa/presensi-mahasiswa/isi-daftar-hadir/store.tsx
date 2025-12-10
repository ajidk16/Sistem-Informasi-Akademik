import { JadwalMengajar } from '@/types/prodi/presensi-mengajar-dosen';
import { create } from 'zustand';

interface ModalState {
    isOpen: boolean;
    modalType: string | null;
    modalData: JadwalMengajar | null;
    openModal: (type: string, data?: JadwalMengajar) => void;
    closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
    isOpen: false,
    modalType: null,
    modalData: null,
    openModal: (type: string, data?: JadwalMengajar) =>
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

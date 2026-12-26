import { create } from 'zustand';


interface userState {
    firstname: string;
    lastname: string;
    email: string;

    updateFirstName: (value: string) => void;
    updateLastName: (value: string) => void;
    updateEmail: (value: string) => void;
}

export const useUser = create<userState>((set) => ({
    firstname: '',
    lastname: '',
    email: '',
    updateFirstName: (value: string) => set({ firstname: value }),
    updateLastName: (value: string) => set({ lastname: value }),
    updateEmail: (value: string) => set({ email: value }),

}));




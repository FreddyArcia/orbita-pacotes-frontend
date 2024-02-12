import { atom } from 'jotai'

const initialValue = localStorage.getItem('comparatorId') ?? null;

export const comparatorIdAtom = atom<string | null>(initialValue);

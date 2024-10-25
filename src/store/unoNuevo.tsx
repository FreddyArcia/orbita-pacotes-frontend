import { atom } from "jotai";

const initialValue = JSON.parse(localStorage.getItem('testStore') ?? JSON.stringify(null));

export const testStore = atom(initialValue);
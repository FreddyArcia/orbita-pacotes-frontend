import { atom } from "jotai";

export const distributionAtom = atom({
    "AdultsRoom1": 0,
    "ChildrenRoom1": 0,
    "AdultsRoom2": 0,
    "ChildrenRoom2": 0,
    "AdultsRoom3": 0,
    "ChildrenRoom3": 0,
});

// export const 

export const rateKey1Atom = atom<string[]>([]);
export const rateKey2Atom = atom<string[]>([]);
export const rateKey3Atom = atom<string[]>([]);

export const placeholderAtom = atom<string[]>([]);
import { atom } from "jotai";
import { DataFormType } from "../components/organisms/checkOut/type";

const initialValue:DataFormType = JSON.parse(localStorage.getItem('reserveDataCollected') ?? JSON.stringify(null));

export const newReserveDataCollectedAtom = atom(initialValue);
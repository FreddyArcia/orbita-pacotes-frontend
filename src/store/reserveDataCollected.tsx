import { atom } from "jotai";
import { DataFormType } from "../components/organisms/checkOut/type";
import { defaultDataForm } from "../components/molecules/comparatorForm/defaultData";

const initialValue:DataFormType = JSON.parse(localStorage.getItem('reserveDataCollected') ?? JSON.stringify(defaultDataForm));

export const newReserveDataCollectedAtom = atom(initialValue);
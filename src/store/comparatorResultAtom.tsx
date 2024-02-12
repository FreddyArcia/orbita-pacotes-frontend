import { atom } from 'jotai'

const defaultComparatorData = {
  action: 0,
  time: "",
  estado: "",
  hotel: "",
  local: "",
  pensao: "",
  reserva: "",
  checkinCheckout: "",
  distribuicao: ""
};

const initialValue = JSON.parse(localStorage.getItem('comparatorResult') ?? JSON.stringify(defaultComparatorData));

export const comparatorDataAtom = atom(initialValue);

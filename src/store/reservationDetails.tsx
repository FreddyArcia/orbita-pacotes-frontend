import { atom } from "jotai";
import { defaultDataForm } from "../components/molecules/comparatorForm/defaultData";
import { ReservationInterface } from "../components/molecules/bookingDetail/type";

const initialValue:ReservationInterface = JSON.parse(localStorage.getItem('reservationDetailsData') ?? JSON.stringify(defaultDataForm));

export const newReservationDetailsDataAtom = atom(initialValue);
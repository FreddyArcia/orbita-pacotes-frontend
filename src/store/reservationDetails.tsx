import { atom } from "jotai";
import { ReservationInterface } from "../components/molecules/bookingDetail/type";

const initialValue:ReservationInterface = JSON.parse(localStorage.getItem('reservationDetailsData') ?? JSON.stringify(null));

export const newReservationDetailsDataAtom = atom(initialValue);
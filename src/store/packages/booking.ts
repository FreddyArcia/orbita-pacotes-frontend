import { BookingResponse } from "@/api/packages/bookings/type"
import { atom } from "jotai"

const initialValue:BookingResponse = JSON.parse(localStorage.getItem('bookingData') ?? JSON.stringify(null))

export const bookingDataStore = atom(initialValue)
import { atom } from "jotai"
import { PreBookingResponse } from "@/api/packages/bookings/type"

// const [packData, setPackData] = useAtom<FullPackageData>(packDataStore);

const initialValue:PreBookingResponse | null = JSON.parse(localStorage.getItem('preBookingData') ?? JSON.stringify(null))

export const preBookingDataStore = atom(initialValue)
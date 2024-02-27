import { atom } from "jotai"
import { FullPackageData } from "../components/molecules"

// const [packData, setPackData] = useAtom<FullPackageData>(packDataStore);

const initialValue:FullPackageData = JSON.parse(localStorage.getItem('packData') ?? JSON.stringify(null))

export const packDataStore = atom(initialValue)
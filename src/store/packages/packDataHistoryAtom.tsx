import { atom } from "jotai";
import { FullPackageData } from "@/api/packages/type";

// const [packData, setPackData] = useAtom<FullPackageData>(packDataStore);

const initialValue: FullPackageData | null = JSON.parse(
  localStorage.getItem("packDataHistory") ?? JSON.stringify(null)
);

export const packDataHistoryStore = atom(initialValue);

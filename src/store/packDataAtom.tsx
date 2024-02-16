import { atom } from "jotai"
import { PackDataCollectedIt } from "../api/type"

const initialValue: PackDataCollectedIt = JSON.parse(localStorage.getItem('PackDataCollected') ?? JSON.stringify(null))

export const PackDataAtom = atom(initialValue)
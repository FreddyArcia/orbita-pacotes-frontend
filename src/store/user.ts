import { atom } from "jotai";
import { User } from "windmill-client";

export const userStore = atom<User | null>(null);
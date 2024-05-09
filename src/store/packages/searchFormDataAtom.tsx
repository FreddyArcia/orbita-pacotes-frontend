
import { FormDataToSeach } from "@/components/molecules/searchPackagesForm/packagesInfo/type";
import { atom } from "jotai";

const initialValue: FormDataToSeach | null = JSON.parse(localStorage.getItem("searchFormData") ?? JSON.stringify(null));

export const searchFormDataStore = atom(initialValue);

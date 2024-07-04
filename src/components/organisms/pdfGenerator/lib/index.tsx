import { FullPackageData } from "@/api/packages/type";
import { Data, TypeData } from "..";
import Roboto_Thin from "@/assets/fonts/Roboto/Roboto-Thin.ttf";
import Roboto_Light from "@/assets/fonts/Roboto/Roboto-Light.ttf";
import Roboto_Regular from "@/assets/fonts/Roboto/Roboto-Regular.ttf";
import Roboto_Medium from "@/assets/fonts/Roboto/Roboto-Medium.ttf";
import Roboto_Bold from "@/assets/fonts/Roboto/Roboto-Bold.ttf";
import Roboto_Black from "@/assets/fonts/Roboto/Roboto-Black.ttf";


export const registerFont = {
  family: "Roboto",
  fonts: [
    {
      src: Roboto_Thin,
      fontWeight: 100,
    },
    {
      src: Roboto_Light,
      fontWeight: 300,
    },
    {
      src: Roboto_Regular,
      fontWeight: 400,
    },
    {
      src: Roboto_Medium,
      fontWeight: 500,
    },
    {
      src: Roboto_Bold,
      fontWeight: 700,
    },
    {
      src: Roboto_Black,
      fontWeight: 900,
    },
  ],
};

export const cleanFileName = (name: string) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .replace(/-+/g, "");
};

export const generateName = (data: Data, type: TypeData) => {
  if (type === "PackgeDetails") {
    const newData = data as FullPackageData;
    return newData.package_search?.package_details.product_name ?? "";
  } else if (type === "BookingDetail") {
    return "BookingDetail";
  }
  return "PdfGenerator";
};

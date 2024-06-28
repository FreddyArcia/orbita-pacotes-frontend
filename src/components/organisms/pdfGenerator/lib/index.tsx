import { FullPackageData } from "@/api/packages/type";
import { Data, TypeData } from "..";

export const registerFont = {
  family: "Roboto",
  fonts: [
    {
      src: `/src/assets/fonts/Roboto/Roboto-Thin.ttf`,
      fontWeight: 100,
    },
    {
      src: `/src/assets/fonts/Roboto/Roboto-Light.ttf`,
      fontWeight: 300,
    },
    {
      src: `/src/assets/fonts/Roboto/Roboto-Regular.ttf`,
      fontWeight: 400,
    },
    {
      src: `/src/assets/fonts/Roboto/Roboto-Medium.ttf`,
      fontWeight: 500,
    },
    {
      src: `/src/assets/fonts/Roboto/Roboto-Bold.ttf`,
      fontWeight: 700,
    },
    {
      src: `/src/assets/fonts/Roboto/Roboto-Black.ttf`,
      fontWeight: 900,
    },
  ],
};

export const generateName = (data: Data, type: TypeData) => {
  if (type === "PackgeDetails") {
    const newData = data as FullPackageData;
    return newData.package_search?.package_details.product_name!;
  } else if (type === "BookingDetail") {
    return "BookingDetail";
  }
  return "PdfGenerator";
};

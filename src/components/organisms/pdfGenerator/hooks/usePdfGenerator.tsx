import { FullPackageData } from "@/api/packages/type";
import { Data, TypeData } from "..";
import { PackgeDetails, SalesData } from "../components/PackgeDetails";
import { BookingDetail } from "../components/BookingDetail";
import { BookingDetailView } from "../components/BookingDetailView";
import { BookingDetailData } from "../../bookingDetail";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { PackgeDetailsList } from "../components/PackgeDetailsList";

export const usePdfGenerator = (salesData: SalesData | undefined) => {
  const dateToday = new Date();
  const day = dateToday.getDate().toString().padStart(2, "0");
  const month = (dateToday.getMonth() + 1).toString().padStart(2, "0");
  const year = dateToday.getFullYear();
  const formateDate = `${year}_${month}_${day}`;

  const renderDocument = (data: Data, type: TypeData) => {
    switch (type) {
      case "PackgeDetails": {
        return (
          <PackgeDetails data={data as FullPackageData} salesData={salesData} />
        );
      }
      case "BookingDetail": {
        return <BookingDetail data={data as BookingDetailData} />;
      }
      case "BookingDetailView": {
        return <BookingDetailView data={data as GetBookingDetailsResponse} />;
      }
      default:
        return <></>;
    }
  };

  const renderArrayDocument = (data: Data[], type: TypeData) => {
    switch (type) {
      case "PackgeDetails": {
        return (
          <PackgeDetailsList
            data={data as Array<FullPackageData>}
            salesData={salesData}
          />
        );
      }
      default:
        return <></>;
    }
  };
  return { formateDate, renderDocument, renderArrayDocument };
};

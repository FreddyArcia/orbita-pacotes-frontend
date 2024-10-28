import { FullPackageData } from "@/api/packages/type";
import { PDFDownloadLink, Font } from "@react-pdf/renderer";
import { PackgeDetails, SalesData } from "./components/PackgeDetails";
import { cleanFileName, generateName, registerFont } from "./lib";
import { BookingDetailData } from "../bookingDetail";
import { BookingDetail } from "./components/BookingDetail";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { BookingDetailView } from "./components/BookingDetailView";
import SaveAltRoundedIcon from "@mui/icons-material/SaveAltRounded";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
Font.register(registerFont);
export type Data =
  | FullPackageData
  | BookingDetailData
  | GetBookingDetailsResponse;
export type TypeData = "PackgeDetails" | "BookingDetail" | "BookingDetailView";
interface PdfGeneratorProps {
  data?: Data;
  dataList?: Data[];
  btnLabel?: string;
  salesData?: SalesData;
  type: TypeData;
  color?: string;
  variant?: "link-style" | "outlined-icon";
}
const PdfGenerator = ({
  data,
  btnLabel,
  salesData,
  type,
  variant,
  color,
}: PdfGeneratorProps) => {
  const dateToday = new Date();
  const day = dateToday.getDate().toString().padStart(2, "0");
  const month = (dateToday.getMonth() + 1).toString().padStart(2, "0");
  const year = dateToday.getFullYear();
  const formateDate = `${year}_${month}_${day}`;

  const renderBuildDocument = (data: Data, type: TypeData) => {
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

  return (
    <PDFDownloadLink
      className={`PdfGeneralBtn ${variant ?? ""}`}
      style={{
        padding: "8px 16px",
        width: "100%",
      }}
      document={renderBuildDocument(data!, type)}
      fileName={`${formateDate}_${cleanFileName(
        generateName(data!, type)
      )}.pdf`}
    >
      {({ loading }) =>
        loading ? (
          "Loading document..."
        ) : (
          <RowAtom gap={1}>
            <TextAtom color={color}>
              {variant === "outlined-icon" && (
                <SaveAltRoundedIcon
                  style={{
                    verticalAlign: "middle",
                    fontSize: 20,
                    marginRight: 8,
                  }}
                />
              )}
              {btnLabel ?? "PDF de orçamento"}
            </TextAtom>
          </RowAtom>
        )
      }
    </PDFDownloadLink>
  );
};

export default PdfGenerator;

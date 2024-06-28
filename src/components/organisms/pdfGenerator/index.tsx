import { FullPackageData } from "@/api/packages/type";
import { PDFDownloadLink, Font } from "@react-pdf/renderer";
import { PackgeDetails, SalesData } from "./components/PackgeDetails";
import { generateName, registerFont } from "./lib";
import { BookingDetailData } from "../bookingDetail";
import { BookingDetail } from "./components/BookingDetail";

Font.register(registerFont);
export type Data = FullPackageData | BookingDetailData;
export type TypeData = "PackgeDetails" | "BookingDetail";

const PdfGenerator = ({
  data,
  btnLabel,
  salesData,
  type,
}: {
  data: Data;
  btnLabel?: string;
  salesData?: SalesData;
  type: TypeData;
}) => {
  const dateToday = new Date();
  const day = dateToday.getDate().toString().padStart(2, "0");
  const month = (dateToday.getMonth() + 1).toString().padStart(2, "0");
  const year = dateToday.getFullYear();
  const formateDate = `${year}_${month}_${day}`;

  const cleanFileName = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_")
      .replace(/-+/g, "");
  };

  const renderBuildDocument = (data: Data, type: TypeData) => {
    if (type === "PackgeDetails") {
      return (
        <PackgeDetails data={data as FullPackageData} salesData={salesData} />
      );
    } else if (type === "BookingDetail") {
      return <BookingDetail data={data as BookingDetailData} />;
    }
    return <></>;
  };

  return (
    <PDFDownloadLink
      className="PdfGeneralBtn"
      style={{padding: 0}}
      document={renderBuildDocument(data, type)}
      fileName={`${formateDate}_${cleanFileName(generateName(data, type))}.pdf`}
    >
      {({ loading }) =>
        loading ? "Loading document..." : btnLabel ?? "PDF de orçamento"
      }
    </PDFDownloadLink>
  );
};

export default PdfGenerator;

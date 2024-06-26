import { FullPackageData } from "@/api/packages/type";
import { PDFDownloadLink, Font } from "@react-pdf/renderer";
import { PackgeDetails, SalesData } from "./components/packgeDetails";
import { registerFont } from "./lib";

Font.register(registerFont);

const PdfGenerator = ({
  data,
  btnLabel,
  salesData,
}: {
  data: FullPackageData;
  btnLabel?: string;
  salesData?: SalesData;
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
  return (
    <PDFDownloadLink
      className="PdfGeneralBtn"
      document={<PackgeDetails data={data} salesData={salesData} />}
      fileName={`${formateDate}_${cleanFileName(
        data.package_search?.package_details.product_name!
      )}.pdf`}
    >
      {({ loading }) =>
        loading ? "Loading document..." : btnLabel ?? "PDF de orçamento"
      }
    </PDFDownloadLink>
  );
};

export default PdfGenerator;

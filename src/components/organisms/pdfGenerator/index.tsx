import { FullPackageData } from "@/api/packages/type";
import { PDFDownloadLink, Font } from "@react-pdf/renderer";
import { PackgeDetails } from "./components/packgeDetails";

Font.register({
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
});

const PdfGenerator = ({ data }: { data: FullPackageData }) => {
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
      document={<PackgeDetails data={data} />}
      fileName={`${formateDate}_${cleanFileName(
        data.package_search?.package_details.product_name!
      )}.pdf`}
    >
      {({ loading }) => (loading ? "Loading document..." : "PDF de orçamento")}
    </PDFDownloadLink>
  );
};

export default PdfGenerator;

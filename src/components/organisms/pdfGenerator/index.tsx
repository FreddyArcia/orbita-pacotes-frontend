import { FullPackageData } from "@/api/packages/type";
import { PDFDownloadLink, Font } from "@react-pdf/renderer";
import { SalesData } from "./components/PackgeDetails";
import { cleanFileName, generateName, registerFont } from "./lib";
import { BookingDetailData } from "../bookingDetail";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import SaveAltRoundedIcon from "@mui/icons-material/SaveAltRounded";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { usePdfGenerator } from "./hooks/usePdfGenerator";
Font.register(registerFont);
export type Data =
  | FullPackageData
  | BookingDetailData
  | GetBookingDetailsResponse;
export type TypeData = "PackgeDetails" | "BookingDetail" | "BookingDetailView";

export interface PdfGeneratorProps {
  data?: Data;
  dataList?: Data[];
  btnLabel?: string;
  salesData?: SalesData;
  type: TypeData;
  color?: string;
  variant?: "link-style" | "outlined-icon";
  style?: React.CSSProperties;
}
const PdfGenerator = (props: PdfGeneratorProps) => {
  const { data, dataList, btnLabel, type, variant, color, style } = props;

  const { formateDate, renderDocument, renderArrayDocument } = usePdfGenerator(
    props.salesData!
  );

  if (dataList) {
    return (
      <PDFDownloadLink
        className={`PdfGeneralBtn ${variant ?? ""}`}
        style={{ ...style }}
        document={renderArrayDocument(dataList!, type)}
        fileName={`${formateDate}.pdf`}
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
  }

  return (
    <PDFDownloadLink
      className={`PdfGeneralBtn ${variant ?? ""}`}
      style={{ ...style }}
      document={renderDocument(data!, type)}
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

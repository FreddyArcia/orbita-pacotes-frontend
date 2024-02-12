import { useAtom } from "jotai";
import { GridAtom } from "../../atoms";
import {
  BookingHeaderMolecule,
  BookingInfoMolecule,
  CancellationTermsMolecule,
  GeneralInfoMolecule,
  PaymentInfoMolecule,
  RoomsGuestsInfoMolecule,
} from "./renderSections";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { useEffect, useRef } from "react";
import { setDataBI, setDataGI, setDataPI } from "./hook/dataFormatting";
import html2canvas from "html2canvas";
import JsPDF from "jspdf";

export const BookingDetailMolecule = () => {
  const [reservationDetailsData] = useAtom(newReservationDetailsDataAtom);
  const reservations = reservationDetailsData.reservations;

  const printRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    console.log("\n[reservationDetailsData]", reservationDetailsData);
  }, [reservationDetailsData]);

  const handleDownloadPdf = async () => {
    if (printRef.current !== null) {
      const canvas = await html2canvas(printRef.current);
      const data = canvas.toDataURL("image/png");

      let pdf = new JsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(data);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const padding = 15;
      const imgWidth = pdfWidth - padding * 2;
      let imgHeight = (imgProps.height * imgWidth) / imgProps.width;

      if (imgHeight > pdfHeight - padding * 2) {
        imgHeight = pdfHeight - padding * 2;
      }

      pdf.addImage(data, "PNG", padding, padding, imgWidth, imgHeight);
      pdf.save(`${reservations.reserve_uuid}-reservation-details.pdf`);
    }
  };

  return (
    <GridAtom p={2} gap={7}>
      <BookingHeaderMolecule
        price={reservations.cancellation_terms[0].cancellation_cost}
        reserve_uuid={reservations.reserve_uuid}
        canceled={reservations.canceled}
        onDownloadPdf={handleDownloadPdf}
      />
      <div ref={printRef}>
        <GridAtom gap={7}>
          <GeneralInfoMolecule data={setDataGI(reservations)} />
          <PaymentInfoMolecule data={setDataPI(reservations)} />
          <BookingInfoMolecule data={setDataBI(reservations)} />
          <RoomsGuestsInfoMolecule data={reservations?.hotels[0]?.rooms} />
          <CancellationTermsMolecule data={reservations.cancellation_terms} />
          {/* <AdditionalInfoMolecule /> */}
        </GridAtom>
      </div>
    </GridAtom>
  );
};

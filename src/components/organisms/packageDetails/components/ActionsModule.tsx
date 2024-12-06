import AddIcon from "@mui/icons-material/Add";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { AssociateCollection } from "@/components/molecules";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import PdfGenerator from "@/components/organisms/pdfGenerator";
import { CircularProgress } from "@mui/material";
import { useEffect, useMemo, useRef } from "react";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { FullPackageData } from "@/api/packages/type";

export const ActionsModule = ({
  onCallBack,
  request_uuid,
  loading,
}: {
  onCallBack: () => void;
  request_uuid?: string;
  loading?: boolean;
}) => {
  const [packData] = useAtom(packDataStore);
  const [preBookingData] = useAtom(preBookingDataStore);
  const { setCourier } = useCourier();
  const pdfKeyRef = useRef(1);

  useEffect(() => {
    pdfKeyRef.current += 1;
  }, [packData]);

  const newPackData = useMemo(() => {
    const newPackageDetails =
      preBookingData?.prebooking_standard_data.package_details;
    if (!newPackageDetails) return packData;
    const newData: FullPackageData | null = packData ? {
      ...packData,
      package_details: newPackageDetails,
    } : null;
    return newData;
  }, [packData, preBookingData]);
  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="associate"
          requestId={request_uuid}
          onCallBack={() => {}}
        />
      ),
    });
  };

  return (
    <GridAtom direction="row" justifyContent="space-between" gap={1}>
      <GridAtom direction="row" gap={2} style={{ width: "initial" }}>
        <PdfGenerator
          key={pdfKeyRef.current}
          data={newPackData!}
          type="PackgeDetails"
          btnLabel="PDF de orçamento"
        />
        <ButtonAtom
          disabled={loading}
          onClick={handleEstimator}
          variant="outlined"
          startIcon={<AddIcon />}
        >
          Orçamentador
        </ButtonAtom>
      </GridAtom>
      <ButtonAtom disabled={loading} onClick={onCallBack}>
        {loading ? <CircularProgress size={24} /> : "Continuar Reserva"}
      </ButtonAtom>
    </GridAtom>
  );
};

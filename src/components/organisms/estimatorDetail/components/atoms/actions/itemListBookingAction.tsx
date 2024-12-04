import { FullPackageData } from "@/api/packages/type";
import { handlePackFullPrice } from "@/api/utils";
import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import { formatNumberWithCommas } from "@/utils";
import { useMemo } from "react";
import { DeassociateAction } from "./deassociateAction";

type ActionType = "see-reserve" | "deactivate";

export const ItemsBookingAction = ({
  data,
  onCallBack,
  bookingStatus,
  collection_uuid,
  bookingId,
}: {
  data: FullPackageData;
  onCallBack: (action: ActionType) => void;
  bookingStatus: string;
  collection_uuid: string;
  bookingId: string;
}) => {
  const { package_search } = data;
  const guestNumber: number = package_search?.availability_request.distributions
    ? summarizeGuests(package_search?.availability_request.distributions, false)
    : 0;

  const price = useMemo(() => {
    const { mainTotalPrice } = handlePackFullPrice(data);
    return Number(mainTotalPrice);
  }, [data]);

  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Preço</TitleAtom>
      <GridAtom>
        <TitleAtom type="h1" style={{ fontSize: 32, lineHeight: 1.5 }}>
          {formatNumberWithCommas(price)}€
        </TitleAtom>
        <TextAtom
          color="#78858C"
          type="small"
          style={{
            fontStyle: "italic",
          }}
        >
          IVA incluído
        </TextAtom>
        <TextAtom
          color="#78858C"
          type="small"
          style={{
            fontStyle: "italic",
          }}
        >
          Suplementos Aéreos Incluídos
        </TextAtom>
      </GridAtom>
      {guestNumber ? (
        <GridAtom gap={1}>
          <TitleAtom type="span">
            {formatNumberWithCommas(Number((price / guestNumber).toFixed(2)))}€
            por pessoa
          </TitleAtom>
        </GridAtom>
      ) : (
        ""
      )}
      <GridAtom gap={1}>
        <ButtonAtom
          style={{ width: "100%" }}
          onClick={() => {
            onCallBack("see-reserve");
          }}
        >
          Ver reserva
        </ButtonAtom>
        <TextAtom style={{ textAlign: "center", width: "100%" }}>
          Reserva: {bookingStatus}
        </TextAtom>
        <DeassociateAction
          bookingId={bookingId}
          collection_uuid={collection_uuid}
          onCallBack={() => onCallBack("deactivate")}
        />
      </GridAtom>
    </GridAtom>
  );
};

// import { preBooking_flow } from "@/api/packages/bookings";
// import { PreBookingResponse } from "@/api/packages/bookings/type";
import { availability_flow } from "@/api/packages/filterAndSearch";
import { AvailabilityFlowResponse } from "@/api/packages/filterAndSearch/type";
import { FullPackageData } from "@/api/packages/type";
import { handlePackFullPrice } from "@/api/utils";
import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import { useCourier } from "@/lib/CourierContext";
import { packDataStore } from "@/store/packages/packDataAtom";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { formatNumberWithCommas, navigateTo } from "@/utils";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { useAtom } from "jotai";
import { useMemo } from "react";

type ActionType = "reserve" | "select" | "detail";

export const ItemsAction = ({
  data,
  onCallBack,
  isSelected,
}: {
  data: FullPackageData;
  onCallBack: (action: ActionType) => void;
  isSelected: boolean;
}) => {
  const { setCourier } = useCourier();

  const [, setPackDataHistory] = useAtom(packDataHistoryStore);
  const [, _setPreBookingData] = useAtom(preBookingDataStore);
  const [, setPackData] = useAtom(packDataStore);

  const { package_search } = data;
  const guestNumber: number = package_search?.availability_request.distributions
    ? summarizeGuests(package_search?.availability_request.distributions, false)
    : 0;

  const price = useMemo(() => {
    const { mainTotalPrice } = handlePackFullPrice(data);
    return Number(mainTotalPrice);
  }, [data]);

  const fetchAvailability = async (data: FullPackageData) => {
    try {
      setCourier({ isOpen: true, type: "loading" });
      const currentRequestUuid = data.uuid_id;
      const responseAF = await availability_flow({
        request_uuid: currentRequestUuid,
      });
      if (!responseAF) return false;
      if (responseAF.status_code.toString().startsWith("50")) {
        setCourier({
          type: "snackbar",
          isOpen: true,
          severity: "error",
          title: `Error: ${responseAF.status_code}`,
          message: responseAF.detail,
        });
        return null;
      }

      const flowResponse = responseAF.data as
        | AvailabilityFlowResponse
        | undefined;
      if (!flowResponse) return false;
      const newRequestUuid = flowResponse.request_uuid;
      // TO: refactor this const { package_hotel, package_flight, package_services } = data;
      // const requestData = {
      //   request_uuid: newRequestUuid,
      //   provider: data.package_search?.provider ?? "",
      //   data: { package_hotel, package_flight, package_services },
      // };
      // const responsePBF = await preBooking_flow(requestData);
      // if (!responsePBF) return false;
      // if (responsePBF.status_code.toString().startsWith("50")) {
      //   setCourier({
      //     type: "snackbar",
      //     isOpen: true,
      //     severity: "error",
      //     title: `Error: ${responsePBF.status_code}`,
      //     message: responsePBF.detail,
      //   });
      //   setInterval(() => {
      //     setPackData(null);
      //     navigateTo(`/custom-package/${currentRequestUuid}`);
      //   }, 500);
      //   return false;
      // }
      setPackData({ ...data, request_uuid: newRequestUuid ?? currentRequestUuid });
      // setPreBookingData(responsePBF.data as PreBookingResponse);

      navigateTo(`/package-details/${newRequestUuid ?? currentRequestUuid}`);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setTimeout(() => {
        setCourier({ isOpen: false, type: "loading" });
      }, 100);
    }
  };

  const handleGoToPreBooking = () => {
    console.log("Inicio del caos", data);
    if (data.uuid_id) {
      setPackDataHistory(data);
      fetchAvailability(data);
    }
  };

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
      <GridAtom gap={1}>
        <TitleAtom type="span">
          {formatNumberWithCommas(Number((price / guestNumber).toFixed(2)))}€
          por pessoa
        </TitleAtom>
      </GridAtom>
      <GridAtom gap={1}>
        <ButtonAtom style={{ width: "100%" }} onClick={handleGoToPreBooking}>
          Reservar
        </ButtonAtom>
        <ButtonAtom
          style={{ width: "100%" }}
          startIcon={isSelected ? <CheckRoundedIcon /> : undefined}
          focus={isSelected}
          onClick={() => {
            onCallBack("select");
          }}
          variant="outlined"
        >
          {isSelected ? "Selecionado" : "Selecionar"}
        </ButtonAtom>
        <ButtonAtom
          style={{ width: "100%" }}
          onClick={() => {
            onCallBack("detail");
          }}
          variant="outlined"
          adVariant="linkStyle"
        >
          Ver detalhes
        </ButtonAtom>
      </GridAtom>
    </GridAtom>
  );
};

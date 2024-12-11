import { AvailabilityFlowResponse } from "@/api/packages/filterAndSearch/type";
import { FullPackageData } from "@/api/packages/type";
import { handlePackFullPrice } from "@/api/utils";
import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import {
  ErrorType,
  useAvailabilityFlow,
} from "@/hooks/apiQueri/useAvailabilityFlow";
import { useCourier } from "@/lib/CourierContext";
import { packDataStore } from "@/store/packages/packDataAtom";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";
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
  const { fetchAvailability } = useAvailabilityFlow();

  const [, setPackDataHistory] = useAtom(packDataHistoryStore);
  const [, setPackData] = useAtom(packDataStore);

  const { package_search } = data;
  const guestNumber: number = package_search?.availability_request.distributions
    ? summarizeGuests(package_search?.availability_request.distributions, false)
    : 0;

  const price = useMemo(() => {
    const { mainTotalPrice } = handlePackFullPrice(data);
    return Number(mainTotalPrice);
  }, [data]);

  const handleAvailability = async (data: FullPackageData) => {
    try {
      setCourier({ isOpen: true, type: "loading" });
      const currentRequestUuid = data.uuid_id;
      const response = await fetchAvailability({
        request_uuid: currentRequestUuid,
        package_search: data.package_search,
      });
      if (!response) return null;

      const isError = response as ErrorType;
      if (isError.error) return null;

      const newFullPackageData = response as FullPackageData;
      if (newFullPackageData.package_search) {
        setPackData({
          ...data,
          request_uuid: currentRequestUuid,
        });
        console.log("El pacote esta en redis");
        navigateTo(`/package-details/${currentRequestUuid}`);
        return true;
      }

      const newAvailabilityFlow = response as AvailabilityFlowResponse;
      const newRequestUuid = newAvailabilityFlow.request_uuid;

      setPackData({
        ...data,
        request_uuid: newRequestUuid,
      });

      console.log("El pacote no esta en redis");
      navigateTo(`/package-details/${newRequestUuid}`);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const handleGoToPreBooking = () => {
    console.log("Inicio del caos", { FullPackageData: data });
    if (data.uuid_id) {
      setPackDataHistory(data);
      handleAvailability(data);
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

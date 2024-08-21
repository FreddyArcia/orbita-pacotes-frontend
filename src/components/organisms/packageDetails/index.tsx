import { GridAtom, ContainerAtom, TitleAtom } from "../../atoms";
import { MainPackageMolecule } from "../../molecules";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { delay, navigateTo } from "@/utils";
import { useEffect } from "react";
import { PackPriceDetail } from "./components/packPriceDetail";
import { PackHotelDetail } from "./components/packHotelDetail";
import { PackFlightDetail } from "./components/packFlightDetail";
import { PackServicesDetail } from "./components/packServicesDetail";
import { ActionsModule } from "./components/ActionsModule";
import "./style.css";
import { IconGoBack } from "@/components/atoms/iconGoBack";
import { useCourier } from "@/lib/CourierContext";
import { preBooking_flow } from "@/api/packages/bookings";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { PreBookingResponse } from "@/api/packages/bookings/type";

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);
  const [, setPreBookingData] = useAtom(preBookingDataStore);
  const { setCourier } = useCourier();

  useEffect(() => {
    if (!packData) {
      delay(1000);
      navigateTo("/custom-package");
    }
  }, [packData]);

  const handleGoTocheckOut = () => {
    setCourier({
      type: "loading",
      isOpen: true,
    });

    const preData = {
      provider: packData.package_search?.package_details.provider!,
      request_uuid: packData.uuid_id!,
      data: {
        package_hotel: packData.package_hotel,
        package_flight: packData.package_flight,
        package_services: packData.package_services,
        package_details: packData.package_details
      },
    };

    // console.log("[PREV] [preBooking_flow]", preData.data);

    preBooking_flow({ ...preData })
      .then((response) => {
        if (response.status_code === 422) {
          console.error("[error] [preBooking_flow]", response);
          setCourier({
            severity: "error",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            title: "Nenhum dado",
            message:
              "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
          });
        } else if (response.errorData) {
          setCourier({
            severity: "error",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            title: response.errorData.name,
            message: response.errorData.body,
          });
          console.error("[error] [preBooking_flow]", response);
        } else {
          // console.log("[response] [preBooking_flow]", response);
          setPreBookingData(response.data as PreBookingResponse);
          setCourier({
            severity: "success",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            message: "A pré-reserva foi efectuada com sucesso!",
          });
          setTimeout(() => {
            navigateTo("/check_out");
          }, 400);
        }
      })
      .catch((error) => {
        console.error("[error] [preBookings]", error);
      })
      .finally(() => {
        setTimeout(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
        }, 100);
      });
  };

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom startIcon={<IconGoBack url="/custom-package" />} type="h1">
            Detalhes de pacote
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={6}>
          <MainPackageMolecule
            step={2}
            allServicesInclided
            onCallBack={handleGoTocheckOut}
            setStartListValue={() => {
              navigateTo("/custom-package");
            }}
          />

          <PackPriceDetail />
          <PackHotelDetail />
          <PackFlightDetail />
          <PackServicesDetail />

          <ActionsModule onCallBack={handleGoTocheckOut} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;

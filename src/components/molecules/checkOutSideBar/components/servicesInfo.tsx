import { GridAtom, TitleAtom } from "@/components/atoms";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useMemo } from "react";
import { PackageServices } from "@/api/packages/type";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { formatingTypeToTitle } from "../../packageOptions/utils/formatingTypeToTitle";
// import { distributionsText } from "@/api/utils";

export const ServicesInfo = ({ row }: { row?: boolean }) => {
  const [packData] = useAtom(packDataStore);

  // const quantity = useMemo(() => {
  //   const availability = packData?.package_search?.availability_request;
  //   if (!availability) {
  //     return 0;
  //   }
  //   return distributionsText(
  //     availability.distributions.length,
  //     [availability.distributions.reduce((sum, item) => sum + item.adults, 0)],
  //     [availability.distributions.reduce((sum, item) => sum + item.children, 0)]
  //   ).quantity;
  // }, [packData?.package_search?.availability_request]);

  const packServicesStays = useMemo(
    () => packData?.package_services,
    [packData]
  );

  return (
    <GridAtom gap={2}>
      <TitleAtom type={"h2"}>Serviços</TitleAtom>
      <GridAtom direction={row ? "row" : "column"} gap={2}>
        {packServicesStays?.map((service: PackageServices, index: number) => {
          return (
            <GridAtom
              key={`${service.id}_${index + 1}`}
              gap={2}
              style={{
                flex: row ? "1 0 40%" : "initial",
                minWidth: 250,
              }}
            >
              <GridAtom>
                <GridAtom
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  gap={0}
                  style={{
                    backgroundColor: row ? "#fff" : "#F0FAFE",
                    padding: "4px 16px",
                    borderRadius: 8,
                  }}
                >
                  <GridAtom
                    direction="row"
                    alignItems="center"
                    gap={2}
                    style={{ width: "initial" }}
                  >
                    <GridAtom style={{ width: 30 }}>
                      {service.type === "transfer" ? (
                        <DirectionsBusIcon />
                      ) : service.type === "insurance" ? (
                        <VerifiedUserRoundedIcon />
                      ) : (
                        <VerifiedRoundedIcon />
                      )}
                    </GridAtom>
                    <TitleAtom type="h3">
                      {formatingTypeToTitle(service.type)}
                    </TitleAtom>
                  </GridAtom>
                  {/* <TitleAtom type="h3">Quantidade: {quantity}</TitleAtom> */}
                </GridAtom>
                <GridAtom
                  direction="row"
                  gap={2}
                  p={2}
                  style={{ flexFlow: "wrap" }}
                >
                  <TitleAtom type="span">{service.title}</TitleAtom>
                  <TitleAtom type="span">{service.description}</TitleAtom>
                </GridAtom>
              </GridAtom>
            </GridAtom>
          );
        })}
      </GridAtom>
    </GridAtom>
  );
};

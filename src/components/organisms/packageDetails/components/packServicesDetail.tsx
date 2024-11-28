import { PackageServices } from "@/api/packages/type";
import { CardAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useAtom } from "jotai";
import { useMemo } from "react";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
// import { distributionsText } from "@/api/utils";

export const PackServicesDetail = () => {
  const [packData] = useAtom(packDataStore);

  // const quantity = useMemo(() => {
  //   const availability = packData.package_search?.availability_request;
  //   if (!availability) {
  //     return 0;
  //   }
  //   return distributionsText(
  //     availability.distributions.length,
  //     [availability.distributions.reduce((sum, item) => sum + item.adults, 0)],
  //     [availability.distributions.reduce((sum, item) => sum + item.children, 0)]
  //   ).quantity;
  // }, [packData.package_search?.availability_request]);

  const packServicesStays = useMemo(
    () => packData?.package_services,
    [packData]
  );
  return (
    <CardAtom>
      <GridAtom p={4} gap={4}>
        <TitleAtom type="h2">Serviços</TitleAtom>
        <GridAtom gap={4} pb={1} style={{ overflow: "auto" }}>
          <GridAtom
            justifyContent="space-between"
            direction="row"
            gap={2}
            style={{ flexWrap: "nowrap" }}
          >
            <GridAtom
              direction="row"
              style={{ flex: "initial", width: "auto", minWidth: 320 }}
            >
              <TitleAtom type="span" style={{ fontWeight: 600 }}>
                Descrição
              </TitleAtom>
            </GridAtom>
            <GridAtom
              direction="row"
              style={{ flex: "initial", width: "auto", flexWrap: "nowrap" }}
              gap={2}
            >
              {/* <TitleAtom type="span" style={{ fontWeight: 600, width: 90 }}>
                Quantidade
              </TitleAtom>
              <TitleAtom type="span" style={{ fontWeight: 600, width: 90 }}>
                Data
              </TitleAtom> */}
              <TitleAtom
                type="span"
                style={{ fontWeight: 600, width: 90, textAlign: "center" }}
              >
                Situação
              </TitleAtom>
            </GridAtom>
          </GridAtom>
          <GridAtom gap={3}>
            {packServicesStays?.map(
              (service: PackageServices, index: number) => {
                return (
                  <GridAtom
                    key={index + 1}
                    justifyContent="space-between"
                    alignItems="center"
                    direction="row"
                    style={{ flexWrap: "nowrap", minWidth: 320 }}
                    gap={2}
                  >
                    <GridAtom
                      direction="row"
                      style={{
                        flex: "initial",
                        width: "auto",
                        flexWrap: "nowrap",
                        minWidth: 320,
                      }}
                      alignItems="center"
                      gap={2}
                    >
                      <GridAtom
                        style={{
                          flex: 1.6,
                          width: 30,
                          maxWidth: 30,
                          minWidth: 25,
                        }}
                      >
                        {service.type === "transfer" ? (
                          <DirectionsBusIcon />
                        ) : service.type === "insurance" ? (
                          <VerifiedUserRoundedIcon />
                        ) : (
                          <VerifiedRoundedIcon />
                        )}
                      </GridAtom>
                      <TitleAtom type="span">{service.title}</TitleAtom>
                    </GridAtom>
                    <GridAtom
                      direction="row"
                      style={{
                        flex: "initial",
                        width: "auto",
                        flexWrap: "nowrap",
                      }}
                      gap={2}
                    >
                      {/* <TitleAtom
                        type="span"
                        style={{ width: 90, textAlign: "center" }}
                      >
                        {quantity}
                      </TitleAtom>
                      <TitleAtom type="span" style={{ width: 90 }}>
                        ...
                      </TitleAtom> */}
                      <TitleAtom
                        type="span"
                        style={{ width: 90, textAlign: "center" }}
                      >
                        {service.status}
                      </TitleAtom>
                    </GridAtom>
                  </GridAtom>
                );
              }
            )}
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};

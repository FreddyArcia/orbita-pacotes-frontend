import { PackageServices } from "@/api/packages/type";
import { CardAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useAtom } from "jotai";
import { useMemo } from "react";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";

export const PackServicesDetail = () => {
  const [packData] = useAtom(packDataStore);

  const packServicesStays = useMemo(
    () => packData?.package_services,
    [packData]
  );
  return (
    <CardAtom>
      <GridAtom p={4} gap={4}>
        <TitleAtom type="h2">Serviços</TitleAtom>
        <GridAtom justifyContent="space-between" direction="row" gap={2}>
          <GridAtom direction="row" style={{ flex: "initial", width: "auto" }}>
            <TitleAtom type="span" style={{ fontWeight: 600 }}>
              Descrição
            </TitleAtom>
          </GridAtom>
          <GridAtom
            direction="row"
            style={{ flex: "initial", width: "auto" }}
            gap={2}
          >
            <TitleAtom
              type="span"
              style={{ fontWeight: 600, width: 90, textAlign: "center" }}
            >
              Situação
            </TitleAtom>
          </GridAtom>
        </GridAtom>
        <GridAtom gap={3}>
          {packServicesStays?.map((service: PackageServices, index: number) => {
            return (
              <GridAtom
                key={index + 1}
                justifyContent="space-between"
                alignItems="center"
                direction="row"
                gap={2}
              >
                <GridAtom
                  direction="row"
                  style={{ flex: "initial", width: "auto" }}
                  alignItems="center"
                  gap={2}
                >
                  <GridAtom style={{ flex: 1.6, width: 30 }}>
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
                  style={{ flex: "initial", width: "auto" }}
                  gap={2}
                >
                  <TitleAtom
                    type="span"
                    style={{ width: 90, textAlign: "center" }}
                  >
                    OK
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            );
          })}
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};

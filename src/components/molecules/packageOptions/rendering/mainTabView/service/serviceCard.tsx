import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  ImgAtom,
  TitleAtom,
} from "@/components/atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import { useMemo, useState } from "react";
import { servicesColDefs } from "../../../data/servicesColDefs";
import { GeneralTable } from "../generalTable";
import { formatingTypeToTitle } from "../../../utils/formatingTypeToTitle";
import { useAtom } from "jotai";

import {
  newServiceSelected,
  removeServiceById,
} from "../../../utils/roomSelected";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";

interface ServiceCardProps {
  data: PackageServices[];
}

export const ServiceCard = ({ data }: ServiceCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const defaultSelectedRowIds = packData.package_services.map(
    (service: PackageServices) => service.id
  );
  const [expandText, setExpandText] = useState<boolean>(false);

  const cleanData = useMemo(() => {
    return data.filter((item) => item.option_type != "included");
  }, [data]);

  const onCellClicked = (params: any) => {
    if (params.node.selected) {
      console.log("Agregar nuevo item", params.data.id);

      setPackData((prev: FullPackageData) => {
        return newServiceSelected(prev, data, params.data.id);
      });
    } else {
      console.log("Remover item", params.data.id);
      setPackData((prev: FullPackageData) => {
        return removeServiceById(prev, params.data.id);
      });
    }
  };

  return (
    <CardAtom>
      <GridAtom direction="row" gap={5} p={3} p_xs={2} style={{flexFlow: 'wrap'}}>
        <GridAtom style={{ flex: 1.6, minWidth: 130 }}>
          <ImgAtom
            url={data[0].image.length !== 0 ? data[0].image : TestImg}
            alt="Hotel Img"
            width={251}
            height={168}
          />
        </GridAtom>
        <GridAtom style={{ flex: 6.1, minWidth: 160 }} gap={1}>
          <TitleAtom type="h3" style={{}}>
            {formatingTypeToTitle(data[0].type)}
          </TitleAtom>
          <p
            style={{
              fontSize: 16,
              maxHeight: expandText ? "initial" : 40,
              overflow: "hidden",
            }}
            className="ExpandText"
          >
            {data[0].description}
          </p>
          <ButtonAtom
            style={{ padding: 0, lineHeight: 1 }}
            className="linkStyle"
            onClick={() => {
              setExpandText(!expandText);
            }}
            variant="outlined"
          >
            {expandText ? "Ver menos" : "Ver mais"}
          </ButtonAtom>
        </GridAtom>
      </GridAtom>

      <DividingLineAtom orientation="h" />

      <GridAtom style={{ flex: 1 }}>
        <GeneralTable
          mainColDefs={servicesColDefs()}
          rowData={cleanData ?? []}
          onCellClicked={onCellClicked}
          clearRowsSelected={false}
          tableStyle="list"
          defaultSelectedRowIds={defaultSelectedRowIds}
        />
      </GridAtom>
    </CardAtom>
  );
};

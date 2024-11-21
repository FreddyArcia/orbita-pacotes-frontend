import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  IconTextAtom,
  ImgAtom,
  TitleAtom,
} from "@/components/atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import { useState } from "react";
import { servicesColDefs } from "../../../data/servicesColDefs";
import { GeneralTable } from "../generalTable";
import { formatingTypeToTitle } from "../../../utils/formatingTypeToTitle";
import { useAtom } from "jotai";
import CheckIcon from "@mui/icons-material/Check";

import {
  newServiceSelected,
  removeServiceById,
} from "../../../utils/roomSelected";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";

interface ServiceCardProps {
  data: PackageServices[];
  onlyList?: boolean;
}

export const ServiceCard = ({ data, onlyList }: ServiceCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const defaultSelectedRowIds = packData?.package_services.map(
    (service: PackageServices) => service.id
  );
  const [expandText, setExpandText] = useState<boolean>(false);

  const onCellClicked = (params: any) => {
    if (params.node.selected) {
      setPackData((prev: FullPackageData) => {
        return newServiceSelected(prev, data, params.data.id);
      });
    } else {
      setPackData((prev: FullPackageData) => {
        return removeServiceById(prev, params.data.id);
      });
    }
  };

  if (onlyList) {
    return (
      <CardAtom>
        <GridAtom gap={2} p={3} p_xs={2}>
          <TitleAtom type="h2">
            {formatingTypeToTitle(data[0].type)} Incluídos
          </TitleAtom>
          {data.map((item: PackageServices, index: number) => {
            return (
              <IconTextAtom
                key={index + 1}
                icon={<CheckIcon style={{ color: "#397189" }} />}
                label={`${item.title}`}
              />
            );
          })}{" "}
        </GridAtom>
      </CardAtom>
    );
  }

  return (
    <CardAtom>
      <GridAtom
        direction="row"
        gap={5}
        p={3}
        p_xs={2}
        style={{ flexFlow: "wrap" }}
      >
        <GridAtom style={{ flex: 3, minWidth: 150, maxHeight: 170 }}>
          <ImgAtom
            url={
              data[0]?.image && data[0]?.image.length !== 0
                ? data[0]?.image
                : TestImg
            }
            alt="Hotel Img"
            width={251}
            height={168}
          />
        </GridAtom>
        <GridAtom style={{ flex: 11, minWidth: 160 }} gap={1}>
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
          length={5}
          mainColDefs={servicesColDefs()}
          rowData={data ?? []}
          onCellClicked={onCellClicked}
          clearRowsSelected={false}
          tableStyle="list"
          defaultSelectedRowIds={defaultSelectedRowIds}
        />
      </GridAtom>
    </CardAtom>
  );
};

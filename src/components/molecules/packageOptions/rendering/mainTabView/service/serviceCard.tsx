import {
  CardAtom,
  DividingLineAtom,
  GridAtom,
  IconTextAtom,
  ImgAtom,
  TitleAtom,
} from "@/components/atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import { useMemo, useRef } from "react";
import { servicesColDefs } from "../../../data/servicesColDefs";
import { formatingTypeToTitle } from "../../../utils/formatingTypeToTitle";
import { useAtom } from "jotai";
import CheckIcon from "@mui/icons-material/Check";

import {
  newServiceSelected,
  removeServiceById,
} from "../../../utils/roomSelected";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";
import { GeneralTable } from "../generalTable";

interface ServiceCardProps {
  data: PackageServices[];
  onlyList?: boolean;
}

export const ServiceCard = ({ data, onlyList }: ServiceCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const tableRef = useRef(null);
  const defaultSelected = useMemo(
    () => packData.package_services.map((service) => service.id),
    [packData]
  );

  const onCellClicked = (params: any) => {
    const newDefault = packData.package_services.map((service) => service.id);
    if (newDefault) {
      const isSelected = newDefault?.includes(params.data.id);
      setPackData((prev: FullPackageData) => {
        const updatedData = isSelected
          ? removeServiceById(prev, params.data.id)
          : newServiceSelected(prev, data, params.data.id);

        return updatedData;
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
        </GridAtom>
      </GridAtom>

      <DividingLineAtom orientation="h" />

      <GridAtom style={{ flex: 1 }}>
        <GeneralTable
          tag="serviços"
          externalGridRef={tableRef}
          key={"GeneralTable"}
          length={5}
          mainColDefs={servicesColDefs(() => {})}
          rowData={data ?? []}
          onCellClicked={(data) => {
            onCellClicked(data);
          }}
          tableStyle="list"
          onlyOne={false}
          defaultSelected={defaultSelected}
        />
      </GridAtom>
    </CardAtom>
  );
};

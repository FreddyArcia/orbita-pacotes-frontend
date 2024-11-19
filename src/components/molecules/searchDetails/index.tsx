import { distributionsText } from "@/api/utils";
import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";
import { FullAvailabilityRequest } from "@/api/packages/filterAndSearch/type";
import { uxDateFormat } from "@/utils";
export const SearchDetailsMolecule = ({
  data,
}: {
  data: FullAvailabilityRequest | null;
}) => {
  if (!data) {
    return <>...</>;
  }

  return (
    <GridAtom gap={3}>
      <TitleAtom type="h2">Detalhes da Pesquisa</TitleAtom>
      <GridAtom direction="row" className="searchRecapMolecule">
        <GridAtom
          className="SRM_item"
          gap={0.5}
          style={{ maxWidth: 140, flex: 1, minWidth: 100 }}
          direction="column"
        >
          <TitleAtom type="h6">Destino</TitleAtom>
          <TitleAtom type="h3">
            {data.availability_request.check_in_dates.origin}
          </TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          className="SRM_item"
          gap={0.5}
          style={{ flex: 2, minWidth: 120 }}
          direction="column"
        >
          <TitleAtom type="h6">Pacote</TitleAtom>
          <TitleAtom type="h3">{data.package_details.product_name}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          className="SRM_item"
          gap={0.5}
          style={{ maxWidth: 150, flex: 1, minWidth: 90 }}
          direction="column"
        >
          <TitleAtom type="h6">Datas</TitleAtom>
          <TitleAtom type="h3">
            {uxDateFormat(data.availability_request.check_in_dates.date, true)}
          </TitleAtom>
        </GridAtom>
        <DividingLineAtom />
        <GridAtom
          className="SRM_item"
          gap={0.5}
          style={{ maxWidth: 100, flex: 1, minWidth: 90 }}
          direction="column"
        >
          <TitleAtom type="h6">Número de noites</TitleAtom>
          <TitleAtom type="h3">
            {data.availability_request.package_details.nights[0]} noites
          </TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noMd noSm" />
        <GridAtom
          className="SRM_item"
          gap={0.5}
          style={{ flex: 2 }}
          direction="column"
        >
          <TitleAtom type="h6">Distribuição</TitleAtom>
          <TitleAtom type="h3">
            {
              distributionsText(
                data.availability_request.distributions.length,
                [
                  data.availability_request.distributions.reduce(
                    (sum, item) => sum + item.adults,
                    0
                  ),
                ],
                [
                  data.availability_request.distributions.reduce(
                    (sum, item) => sum + item.children,
                    0
                  ),
                ]
              ).text
            }
          </TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default SearchDetailsMolecule;

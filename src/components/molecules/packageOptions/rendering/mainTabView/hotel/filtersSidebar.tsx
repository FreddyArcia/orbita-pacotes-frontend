import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import { PackageHotel } from "@/api/packages/type";
import { useFiltersHotels } from "../../../hooks/useFiltersHotels";
import { FilterByTerm } from "./atoms/filterByTerm";
import { FilterByPrice } from "./atoms/filterByPrice";
import { FilterByStars } from "./atoms/filterByStars";
import { FilterByRegimes } from "./atoms/filterByRegimes";

export const FiltersSidebar = ({
  originalData,
  setFilteredData,
}: {
  originalData: PackageHotel;
  setFilteredData: React.Dispatch<React.SetStateAction<PackageHotel>>;
}) => {
  const { width } = useWindowSize();
  const { filterByTerm, filterByPrice, filterByStars, filterByRegimes } =
    useFiltersHotels(setFilteredData, originalData);

  if (width <= 768) {
    return;
  }
  return (
    <CardAtom>
      <GridAtom p={3} gap={4}>
        <GridAtom>
          <TitleAndActionBtnAtom
            title="Filtrar Resultados"
            labelBtn="Limpar"
            clickCallBack={() => {}}
          />
        </GridAtom>

        <FilterByTerm onFilter={filterByTerm} />

        <FilterByPrice originalData={originalData} onFilter={filterByPrice} />

        <FilterByStars originalData={originalData} onFilter={filterByStars} />

        <FilterByRegimes
          originalData={originalData}
          onFilter={filterByRegimes}
        />
      </GridAtom>
    </CardAtom>
  );
};

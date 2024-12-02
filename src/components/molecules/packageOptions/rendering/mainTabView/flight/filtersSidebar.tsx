import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import { PackageFlight } from "@/api/packages/type";
import { useFiltersFlight } from "../../../hooks/useFiltersFlight";
import { FilterByTerm } from "./atoms/filterByTerm";
import { FilterBySchedule } from "./atoms/filterBySchedule";
import { FilterByScales } from "./atoms/filterByScales";
import { FilterByBaggage } from "./atoms/filterByBaggage";

export const FiltersSidebar = ({
  originalData,
  setFilteredData,
}: {
  originalData: PackageFlight[];
  setFilteredData: React.Dispatch<React.SetStateAction<PackageFlight[]>>;
}) => {
  const { filterByTerm, filterBySchedule, filterByScales, filterByBaggage } =
    useFiltersFlight(setFilteredData, originalData);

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
        <FilterBySchedule data={originalData} onFilter={filterBySchedule} />
        <FilterByScales data={originalData} onFilter={filterByScales} />
        <FilterByBaggage data={originalData} onFilter={filterByBaggage} />

        {/* <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Tarifa</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "Tarifa flexível", value: "1" },
                  { option: "Tarifa não flexível", value: "2" },
                ]}
                onChangeCallback={() => {}}
              />
            </GridAtom>
          </FormGroup>
        </GridAtom> */}
      </GridAtom>
    </CardAtom>
  );
};

import { FormGroup } from "@mui/material";
import {
  CardAtom,
  GridAtom,
  InputCheckBoxAtom,
  LabelAtom,
  SelectAtom,
  TitleAndActionBtnAtom,
} from "@/components/atoms";
import { PackageFlight } from "@/api/packages/type";
import { useFiltersFlight } from "../../../hooks/useFiltersFlight";
import { FilterByTerm } from "./atoms/filterByTerm";
import { FilterBySchedule } from "./atoms/filterBySchedule";

export const FiltersSidebar = ({
  originalData,
  setFilteredData,
}: {
  originalData: PackageFlight[];
  setFilteredData: React.Dispatch<React.SetStateAction<PackageFlight[]>>;
}) => {
  const { filterByTerm, filterBySchedule } = useFiltersFlight(
    setFilteredData,
    originalData
  );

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

        <FilterBySchedule
          originalData={originalData}
          onFilter={filterBySchedule}
        />

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Escalas</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "1 Escala", value: "1" },
                  { option: "2 Escala", value: "2" },
                ]}
                onChangeCallback={() => {}}
              />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Bagagem</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "Com bagagem", value: "1" },
                  { option: "Sem bagagem", value: "2" },
                ]}
                onChangeCallback={() => {}}
              />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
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
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Partida até</strong>
          </LabelAtom>
          <GridAtom gap={1}>
            <SelectAtom
              options={[{ option: "a", value: "a" }]}
              placeholder="Selecionar"
              onChangeCallback={() => {}}
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
